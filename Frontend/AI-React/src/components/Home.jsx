import React from 'react'
import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div className="hero-inner">
          <div className="hero-media">
            <img
              src="https://placehold.co/1000x520/0f172a/ffffff?text=AI+Tech+Illustration"
              alt="AI Illustration"
              className="hero-image"
            />
          </div>
          <div className="hero-content">
            <h1>Reimagine Development with AI</h1>
            <p className="lead">Build faster, smarter applications with generative AI tooling, analytics, and automation.</p>
            <div className="hero-cta">
              <Link to="/signup" className="btn btn-primary">Get Started</Link>
              <Link to="/login" className="btn btn-outline-primary">Login</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}