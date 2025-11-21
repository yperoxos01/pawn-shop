'use client'

import { useState } from 'react'

export default function OfferForm({ banknoteId, minAccept }:{ banknoteId:string, minAccept:number }) {
  const [email, setEmail] = useState('')
  const [amount, setAmount] = useState('')
  const [msg, setMsg] = useState<string|null>(null)
  const [submitting, setSubmitting] = useState(false)

  const submit = async (e:React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    setMsg(null)
    try {
      const cents = Math.round(parseFloat(amount.replace(',','.'))*100)
      const res = await fetch('/api/offer', {
        method: 'POST',
        headers: { 'Content-Type':'application/json' },
        body: JSON.stringify({ banknoteId, email, amount: cents })
      })
      const data = await res.json()
      if (data.ok) {
        const autoAccept = cents >= minAccept
        setMsg(autoAccept ? 'Offer auto-accepted! We will contact you for checkout.' : 'Offer received. We will respond shortly.')
      } else {
        setMsg('Error: ' + data.error)
      }
    } catch (e:any) {
      setMsg('Error: ' + e.message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form onSubmit={submit} className="flex flex-col gap-2">
      <input required type="email" placeholder="Your email" value={email} onChange={e=>setEmail(e.target.value)} className="border rounded-lg px-3 py-2" />
      <input required type="number" step="0.01" placeholder="Offer amount (EUR)" value={amount} onChange={e=>setAmount(e.target.value)} className="border rounded-lg px-3 py-2" />
      <button disabled={submitting} className="btn px-4 py-2 rounded-lg">{submitting ? 'Submitting...' : 'Submit Offer'}</button>
      {msg && <p className="text-sm">{msg}</p>}
      <p className="text-xs text-gray-500">Auto-accept threshold: {(minAccept/100).toFixed(2)} €</p>
    </form>
  )
}
