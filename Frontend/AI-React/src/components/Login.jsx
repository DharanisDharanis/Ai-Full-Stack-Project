import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function Login() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [remember, setRemember] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    if (!email || !password) {
      setError('Please enter both email and password.')
      return
    }

    setLoading(true)
    try {
      // Simulate an async login request
      await new Promise((res) => setTimeout(res, 800))

      // Example credential check (replace with real API call)
      // For demo purposes, any email/password will work
      console.log('Login successful for:', email)
      localStorage.setItem('user', email)
      window.dispatchEvent(new Event('authChange'))
      navigate('/#how-it-works')
    } catch (err) {
      setError(err.message || 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container-fluid vh-100 d-flex align-items-center justify-content-center bg-light">
      <div className="card shadow-lg border-0" style={{ maxWidth: '400px', width: '100%' }}>
        <div className="card-body p-4">
          <h2 className="card-title text-center mb-2 fw-bold">🔐 Welcome Back</h2>
          <p className="text-center text-muted mb-4">Sign in to continue to your account</p>

          {error && <div className="alert alert-danger" role="alert">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="form-floating mb-3">
              <input
                type="email"
                className="form-control"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                required
              />
              <label htmlFor="email">Email address</label>
            </div>

            <div className="mb-3">
              <div className="input-group">
                <div className="form-floating flex-fill">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    className="form-control"
                    id="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Password"
                    required
                  />
                  <label htmlFor="password">Password</label>
                </div>
                <button
                  type="button"
                  className="btn btn-outline-secondary"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? '🙈' : '👁️'}
                </button>
              </div>
            </div>

            <div className="d-flex justify-content-between align-items-center mb-3">
              <div className="form-check">
                <input
                  className="form-check-input"
                  type="checkbox"
                  id="remember"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                />
                <label className="form-check-label" htmlFor="remember">
                  Remember me
                </label>
              </div>
              <Link to="/forgot-password" className="text-decoration-none">Forgot Password?</Link>
            </div>

            <button type="submit" className="btn btn-primary w-100 mb-3" disabled={loading}>
              {loading ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                  Signing in...
                </>
              ) : (
                'Sign In'
              )}
            </button>

            <div className="text-center mb-3">
              <span className="text-muted">or continue with</span>
            </div>

            <div className="d-flex gap-2 mb-3">
              <button type="button" className="btn btn-outline-primary flex-fill">
                🔵 Google
              </button>
              <button type="button" className="btn btn-outline-primary flex-fill">
                🐙 GitHub
              </button>
            </div>

            <p className="text-center mb-0">
              Don't have an account? <Link to="/signup" className="text-decoration-none fw-bold">Sign up</Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  )
}
