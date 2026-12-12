import { useState } from 'react'
import { Link } from 'react-router-dom'
import { z } from 'zod'
import { apiRequest } from './api'
import './Support.css'

const signInSchema = z.object({
  email: z.string().trim().toLowerCase().pipe(z.email('Enter a valid email address.')),
  password: z.string().min(1, 'Enter your password.').max(72, 'Password must be 72 characters or fewer.'),
})

function Support() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState({})
  const [message, setMessage] = useState('')
  const [messageType, setMessageType] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (event) => {
    event.preventDefault()
    setMessage('')

    const result = signInSchema.safeParse({ email, password })
    if (!result.success) {
      const fieldErrors = {}
      result.error.issues.forEach((issue) => {
        const field = issue.path[0]
        if (!fieldErrors[field]) fieldErrors[field] = issue.message
      })
      setErrors(fieldErrors)
      return
    }

    setErrors({})
    setIsSubmitting(true)
    try {
      const response = await apiRequest('/api/login', {
        method: 'POST',
        body: result.data,
      })
      if (!response.token) {
        throw new Error('The server did not return a sign-in token. Please try again.')
      }

      localStorage.setItem('token', response.token)
      setMessage('You’re signed in and ready to explore the catalog.')
      setMessageType('success')
    } catch (requestError) {
      setMessage(requestError instanceof Error
        ? requestError.message
        : 'Unable to reach the server. Check your connection and try again.')
      setMessageType('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="auth-page">
      <section className="auth-card" aria-labelledby="signin-title">
        <div className="auth-aside">
          <span className="auth-eyebrow">SECE MARKET</span>
          <h1>Good to see you again.</h1>
          <p>Sign in to browse the catalog and get back to the products you love.</p>
          <div className="auth-aside-note">
            <span aria-hidden="true">✦</span>
            A simple marketplace for buyers and sellers.
          </div>
        </div>

        <div className="auth-content">
          <div className="auth-heading">
            <span className="auth-kicker">WELCOME BACK</span>
            <h2 id="signin-title">Sign in to your account</h2>
            <p>Use the email address and password linked to your account.</p>
          </div>

          <form className="auth-form" onSubmit={handleSubmit} noValidate>
            <div className="auth-field">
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
                  setMessage('')
                }}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'support-email-error' : undefined}
              />
              {errors.email && <span className="auth-field-error" id="support-email-error">{errors.email}</span>}
            </div>

            <div className="auth-field">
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
                  setMessage('')
                }}
                aria-invalid={Boolean(errors.password)}
                aria-describedby={errors.password ? 'support-password-error' : undefined}
              />
              {errors.password && <span className="auth-field-error" id="support-password-error">{errors.password}</span>}
            </div>

            <button className="auth-submit" type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Signing in…' : 'Sign in'}
              {!isSubmitting && <span aria-hidden="true">→</span>}
            </button>
            {message && (
              <p className={`auth-message auth-message-${messageType}`} role={messageType === 'error' ? 'alert' : 'status'}>
                {message}{messageType === 'success' && <> <Link to="/product">Open catalog</Link></>}
              </p>
            )}
          </form>

          <p className="auth-switch">
            New to SECE Market? <Link to="/register">Create an account</Link>
          </p>
        </div>
      </section>
    </div>
  )
}

export default Support
