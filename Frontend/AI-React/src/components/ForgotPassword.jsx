import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function ForgotPassword() {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!email) return
    // Simulate submit
    setTimeout(() => {
      setSent(true)
    }, 600)
  }

  return (
    <div className="auth-page">
      <div className="card shadow">
        <div className="card-body">
          <h3 className="mb-2">Reset your password</h3>
          <p className="text-muted mb-3">Enter your email and we'll send password reset instructions.</p>

          {sent ? (
            <div className="alert alert-success">If that email exists, we've sent reset instructions.</div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Email</label>
                <input type="email" className="form-control" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@company.com" required />
              </div>
              <div className="d-flex gap-2">
                <button type="submit" className="btn btn-primary">Send Reset</button>
                <button type="button" className="btn btn-outline-secondary" onClick={() => navigate('/login')}>Back to Login</button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
