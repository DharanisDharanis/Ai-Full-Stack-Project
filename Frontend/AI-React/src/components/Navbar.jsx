import React from 'react'
import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <header className="app-navbar">
      <div className="nav-inner">
        <div className="brand">🤖 AI React</div>
        <nav className="nav-actions">
          <Link to="/login" className="btn btn-outline-primary">Login</Link>
          <Link to="/signup" className="btn btn-primary">Sign Up</Link>
        </nav>
      </div>
    </header>
  )
}
