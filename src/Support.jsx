import { useState } from 'react'
import { Link } from 'react-router-dom'
import { z } from 'zod'
import './Support.css'

const signInSchema = z.object({
  email: z.string().trim().toLowerCase().pipe(z.email('Enter a valid email address')),
  password: z.string().min(1, 'Enter your password').max(72, 'Password must be 72 characters or fewer'),
})

const apiBaseUrl = (import.meta.env.VITE_API_URL || 'https://backend-sece-ecom-1-llxh.onrender.com')
  .replace(/\/+$/, '')

function Support() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState({})
  const [message, setMessage] = useState('')
  const [messageType, setMessageType] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const sendLoginDetails = async (event) => {
    event.preventDefault()
    setMessage('')
    setMessageType('')

    const result = signInSchema.safeParse({ email, password })
    if (!result.success) {
      setErrors(Object.fromEntries(
        result.error.issues.map((issue) => [issue.path[0], issue.message]),
      ))
      return
    }

    setErrors({})
    setIsSubmitting(true)

    try {
      const response = await fetch(`${apiBaseUrl}/api/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(result.data),
      })
      const payload = await response.json().catch(() => ({}))

      if (!response.ok) {
        throw new Error(payload.msg || `Sign in failed (${response.status}). Please try again.`)
      }
      if (!payload.token) {
        throw new Error('The server did not return a sign-in token. Please try again.')
      }

      localStorage.setItem('token', payload.token)
      setMessage('You are signed in and ready to explore the catalog.')
      setMessageType('success')
    } catch (error) {
      setMessage(error instanceof Error
        ? error.message
        : 'Unable to reach the server. Check your connection and try again.')
      setMessageType('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className="support-page">
      <section className="support-card" aria-labelledby="support-title">
        <div className="support-intro">
          <span className="support-eyebrow">SECE COMMERCE</span>
          <h1 id="support-title">Welcome back</h1>
          <p>Sign in to browse the catalog and manage your account.</p>

          <div className="support-highlights" aria-label="Account features">
            <div className="support-highlight">
              <span className="support-highlight-icon" aria-hidden="true">01</span>
              <span>Explore the product catalog</span>
            </div>
            <div className="support-highlight">
              <span className="support-highlight-icon" aria-hidden="true">02</span>
              <span>Manage your seller listings</span>
            </div>
          </div>
        </div>

        <div className="support-form-panel">
          <div className="support-form-heading">
            <h2>Sign in</h2>
            <p>Enter the email and password linked to your account.</p>
          </div>

          <form onSubmit={sendLoginDetails} noValidate>
            <div className="support-field">
              <label htmlFor="support-email">Email address</label>
              <input
                autoComplete="email"
                id="support-email"
                name="email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value)
                  setErrors((current) => ({ ...current, email: '' }))
                }}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'support-email-error' : undefined}
              />
              {errors.email && <span className="support-field-error" id="support-email-error">{errors.email}</span>}
            </div>

            <div className="support-field">
              <label htmlFor="support-password">Password</label>
              <input
                autoComplete="current-password"
                id="support-password"
                name="password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(event) => {
                  setPassword(event.target.value)
                  setErrors((current) => ({ ...current, password: '' }))
                }}
                aria-invalid={Boolean(errors.password)}
                aria-describedby={errors.password ? 'support-password-error' : undefined}
              />
              {errors.password && <span className="support-field-error" id="support-password-error">{errors.password}</span>}
            </div>

            <button className="support-submit" type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Signing in…' : 'Sign in'}
              {!isSubmitting && <span aria-hidden="true">→</span>}
            </button>
            {message && (
              <p className={`support-status support-status-${messageType}`} role={messageType === 'error' ? 'alert' : 'status'}>
                {message}
              </p>
            )}
          </form>

          <p className="support-register">
            New to SECE Commerce? <Link to="/register">Create an account</Link>
          </p>
        </div>
      </section>
    </main>
  )
}

export default Support
