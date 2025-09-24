import React from 'react'
import { BrowserRouter, Routes, Route, Link, Navigate } from 'react-router-dom'
import { GoalsPage } from './pages/GoalsPage'
import { GoalDetailPage } from './pages/GoalDetailPage'
import { CreateGoalPage } from './pages/CreateGoalPage'
import { ImpactDashboard } from './pages/ImpactDashboard'

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <div className="app">
        <header className="hero">
          <h1>Splindra</h1>
          <p>Group Goals with Admin & Real-time Tracking</p>
          <nav className="nav">
            <Link to="/goals">Goals</Link>
            <Link to="/goals/new">Create Goal</Link>
            <Link to="/impact">Impact</Link>
          </nav>
        </header>
        <Routes>
          <Route path="/" element={<Navigate to="/goals" replace />} />
          <Route path="/goals" element={<GoalsPage />} />
          <Route path="/goals/new" element={<CreateGoalPage />} />
          <Route path="/goals/:id" element={<GoalDetailPage />} />
          <Route path="/impact" element={<ImpactDashboard />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}


