import React, { useEffect, useMemo, useState } from 'react'
import { api } from '../../util/api'
import { inr } from '../../util/inr'

type Goal = { id: number; name: string; target_amount: string; total_contributed: string; progress_percent: number }

export const ImpactDashboard: React.FC = () => {
  const [goals, setGoals] = useState<Goal[]>([])

  useEffect(() => {
    api.get('/goals/').then(res => setGoals(res.data))
  }, [])

  const totals = useMemo(() => {
    const raised = goals.reduce((a, g) => a + Number(g.total_contributed || 0), 0)
    const targets = goals.reduce((a, g) => a + Number(g.target_amount || 0), 0)
    const percent = targets > 0 ? (raised / targets) * 100 : 0
    return { raised, targets, percent }
  }, [goals])

  return (
    <div className="grid">
      <div className="card">
        <h3>Total Raised</h3>
        <div className="big">{inr(totals.raised)}</div>
      </div>
      <div className="card">
        <h3>Total Targets</h3>
        <div className="big">{inr(totals.targets)}</div>
      </div>
      <div className="card">
        <h3>Overall Progress</h3>
        <div className="progress lg"><div className="bar" style={{ width: `${Math.min(100, Math.max(0, totals.percent))}%` }} /></div>
      </div>
      {goals.map(g => (
        <div key={g.id} className="card">
          <h3>{g.name}</h3>
          <div className="row"><span>Raised</span><strong>{inr(g.total_contributed || '0')}</strong></div>
          <div className="row"><span>Target</span><strong>{inr(g.target_amount)}</strong></div>
          <div className="progress"><div className="bar" style={{ width: `${Math.min(100, Math.max(0, g.progress_percent))}%` }} /></div>
        </div>
      ))}
    </div>
  )
}



