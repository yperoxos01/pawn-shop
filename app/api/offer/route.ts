import { prisma } from '@/lib/db'
import { z } from 'zod'

const OfferSchema = z.object({
  banknoteId: z.string().cuid(),
  email: z.string().email(),
  amount: z.number().int().positive()
})

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const data = OfferSchema.parse(body)
    const created = await prisma.offer.create({ data: { ...data, status: 'pending' } })
    return new Response(JSON.stringify({ ok:true, offer: created }), { status: 201 })
  } catch (e:any) {
    return new Response(JSON.stringify({ ok:false, error: e.message }), { status: 400 })
  }
}
