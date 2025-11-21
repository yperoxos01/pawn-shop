import { prisma } from '@/lib/db'
import { fmtEUR } from '@/lib/money'
import OfferForm from '@/components/OfferForm'

export default async function NotePage({ params }: { params: { id: string } }) {
  const n = await prisma.banknote.findUnique({ where: { id: params.id } })
  if (!n) return <div className="card">Not found</div>
  return (
    <div className="card">
      <div className="flex flex-wrap gap-2 mb-2">
        <span className="badge">{n.country}</span>
        {n.pick && <span className="badge">{n.pick}</span>}
        {n.charlton && <span className="badge">{n.charlton}</span>}
        <span className="badge">{n.gradeAgency} {n.gradeValue}{n.gradeMod ? ' '+n.gradeMod : ''}</span>
      </div>
      <h2 className="text-xl font-semibold mb-1">{n.title}</h2>
      <p className="text-sm text-gray-600 mb-3">{n.year} • {n.denomination} • {n.signatures ?? ''} • {n.printer ?? ''}</p>
      <div className="grid md:grid-cols-2 gap-3 mb-4">
        {(n.images.split('.')).map((src,i)=>(<img key={i} src={src} alt="" className="rounded-lg border" />))}
      </div>
      <div className="flex items-center justify-between mb-3">
        <span className="font-bold text-lg">{fmtEUR(n.askPrice)}</span>
        <a href="#" className="btn-ghost px-3 py-2 rounded-lg">Buy Now (stub)</a>
      </div>
      <hr />
      <h3 className="text-lg font-semibold mb-2">Make an Offer</h3>
      <OfferForm banknoteId={n.id} minAccept={Math.round(n.askPrice*0.85)} />
    </div>
  )
}
