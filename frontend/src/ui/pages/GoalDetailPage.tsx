import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { api } from '../../util/api'
import { inr } from '../../util/inr'

type Contribution = { id: number; user?: { id: number; username: string }; amount: string; note?: string; created_at: string }
type Goal = {
  id: number
  name: string
  target_amount: string
  progress_percent: number
  total_contributed: string
  contributions: Contribution[]
}

export const GoalDetailPage: React.FC = () => {
  const { id } = useParams()
  const [goal, setGoal] = useState<Goal | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [amount, setAmount] = useState('')
  const [note, setNote] = useState('')
  const [tips, setTips] = useState<string[]>([])

  const load = () => {
    if (!id) return
    setLoading(true)
    api.get(`/goals/${id}/`).then(res => setGoal(res.data)).catch(() => setError('Failed to load goal')).finally(() => setLoading(false))
    api.get(`/goals/${id}/suggestions/`).then(res => setTips(res.data?.suggestions || [])).catch(() => {})
  }

  useEffect(() => { load() }, [id])

  const contribute = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!id) return
    try {
      await api.post(`/goals/${id}/contribute/`, { amount, note })
      setAmount('')
      setNote('')
      load()
    } catch (e) {
      setError('Contribution failed')
    }
  }

  if (loading || !goal) return <p>Loading…</p>
  if (error) return <p className="error">{error}</p>

  return (
    <div className="detail">
      <div className="card">
        <h2>{goal.name}</h2>
        <div className="progress lg">
          <div className="bar" style={{ width: `${Math.min(100, Math.max(0, goal.progress_percent))}%` }} />
        </div>
        <div className="row"><span>Raised</span><strong>{inr(goal.total_contributed || '0')}</strong></div>
        <div className="row"><span>Target</span><strong>{inr(goal.target_amount)}</strong></div>
      </div>

      <div className="grid two">
        <div className="card">
          <h3>Contribute</h3>
          <form className="form" onSubmit={contribute}>
            <input value={amount} onChange={e=>setAmount(e.target.value)} placeholder="Amount (₹)" inputMode="decimal" required />
            <input value={note} onChange={e=>setNote(e.target.value)} placeholder="Note (optional)" />
            <button type="submit">Contribute</button>
          </form>
        </div>

        <div className="card">
          <h3>Suggestions 🤖</h3>
          <ul>
            {tips.map((t, i) => <li key={i}>{t}</li>)}
          </ul>
        </div>
      </div>

      <div className="card">
        <h3>Recent Contributions</h3>
        <ul className="list">
          {goal.contributions.map(c => (
            <li key={c.id} className="row">
              <span>{c.user?.username ?? 'Member'} — {new Date(c.created_at).toLocaleString()}</span>
              <strong>{inr(c.amount)}</strong>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}



