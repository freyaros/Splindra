import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../../util/api'
import { inr } from '../../util/inr'

type Goal = {
  id: number
  name: string
  target_amount: string
  progress_percent: number
  total_contributed: string
}

export const GoalsPage: React.FC = () => {
  const [goals, setGoals] = useState<Goal[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    setLoading(true)
    api.get('/goals/').then(res => setGoals(res.data)).catch(() => setError('Failed to load goals')).finally(() => setLoading(false))
  }, [])

  if (loading) return <p>Loading…</p>
  if (error) return <p className="error">{error}</p>

  return (
    <div className="grid">
      {goals.map(g => (
        <Link className="card link-card" key={g.id} to={`/goals/${g.id}`}>
          <h3>{g.name}</h3>
          <div className="progress">
            <div className="bar" style={{ width: `${Math.min(100, Math.max(0, g.progress_percent))}%` }} />
          </div>
          <div className="row">
            <span>Raised</span>
            <strong>{inr(g.total_contributed || '0')}</strong>
          </div>
          <div className="row">
            <span>Target</span>
            <strong>{inr(g.target_amount)}</strong>
          </div>
        </Link>
      ))}
    </div>
  )
}



