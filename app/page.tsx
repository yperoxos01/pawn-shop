import Link from 'next/link'
import { prisma } from '@/lib/db'
import { fmtEUR } from '@/lib/money'

export default async function Page() {
  const notes = await prisma.banknote.findMany({ where: { status: 'listed' }, orderBy: { createdAt: 'desc' } })
  return (
    <div className="grid md:grid-cols-2 gap-4">
      {notes.map(n => (
        <div key={n.id} className="card">
          <div className="flex gap-2 mb-2">{['country','pick','charlton','gradeAgency'].map((k,i) => (
            <span key={i} className="badge">{(n as any)[k] ?? ''}</span>
          ))}</div>
          <h2 className="text-lg font-semibold mb-1">{n.title}</h2>
          <p className="text-sm text-gray-600 mb-3">{n.year} • {n.denomination} • {n.signatures ?? ''}</p>
          <div className="grid grid-cols-3 gap-2 mb-3">
            {(n.images.split(',')).slice(0,3).map((src,i)=>(
              <img key={i} src={src} alt="" className="rounded-lg border" />
            ))}
          </div>
          <div className="flex items-center justify-between">
            <span className="font-bold">{fmtEUR(n.askPrice)}</span>
            <Link href={`/note/${n.id}`} className="btn">View</Link>
          </div>
        </div>
      ))}
    </div>
  )
}
