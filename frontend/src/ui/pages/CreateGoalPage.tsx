import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { api } from '../../util/api'

export const CreateGoalPage: React.FC = () => {
  const [name, setName] = useState('')
  const [target, setTarget] = useState('')
  const [group, setGroup] = useState('1') // simple default group id
  const [deadline, setDeadline] = useState('')
  const [error, setError] = useState<string | null>(null)
  const navigate = useNavigate()

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    try {
      const res = await api.post('/goals/', { name, target_amount: target, group, deadline: deadline || null })
      navigate(`/goals/${res.data.id}`)
    } catch (e) {
      setError('Failed to create goal')
    }
  }

  return (
    <div className="card">
      <h2>Create Goal</h2>
      {error && <p className="error">{error}</p>}
      <form className="form" onSubmit={submit}>
        <input value={name} onChange={e=>setName(e.target.value)} placeholder="Goal name" required />
        <input value={target} onChange={e=>setTarget(e.target.value)} placeholder="Target amount (₹)" inputMode="decimal" required />
        <input value={group} onChange={e=>setGroup(e.target.value)} placeholder="Group ID" inputMode="numeric" required />
        <input value={deadline} onChange={e=>setDeadline(e.target.value)} placeholder="Deadline (YYYY-MM-DD)" />
        <button type="submit">Create</button>
      </form>
      <p className="hint">Note: Authentication and group selection UI can be added later.</p>
    </div>
  )
}
