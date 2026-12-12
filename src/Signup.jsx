import { useState } from 'react'
import { Link } from 'react-router-dom'
import { z } from 'zod'
import { apiRequest } from './api'
import './Support.css'

const registrationSchema = z.object({
  username: z.string()
    .trim()
    .min(3, 'Username must be at least 3 characters.')
    .max(30, 'Username must be at most 30 characters.')
    .regex(/^[a-zA-Z0-9_]+$/, 'Use only letters, numbers, and underscores.'),
  email: z.string().trim().toLowerCase().pipe(z.email('Enter a valid email address.')),
  password: z.string()
    .min(8, 'Password must be at least 8 characters.')
    .max(72, 'Password must be 72 characters or fewer.')
    .regex(/[a-z]/, 'Add a lowercase letter.')
    .regex(/[A-Z]/, 'Add an uppercase letter.')
    .regex(/[0-9]/, 'Add a number.'),
  role: z.enum(['buyer', 'seller']),
})

function Signup() {
  const [form, setForm] = useState({ username: '', email: '', password: '', role: 'buyer' })
  const [errors, setErrors] = useState({})
  const [message, setMessage] = useState('')
  const [messageType, setMessageType] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const updateField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }))
    setErrors((current) => ({ ...current, [field]: '' }))
    setMessage('')
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setMessage('')
    setMessageType('')

    const result = registrationSchema.safeParse(form)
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
      const response = await apiRequest('/api/register', {
        method: 'POST',
        body: result.data,
      })
      setMessage(response.msg || 'Your account has been created. You can sign in now.')
      setMessageType('success')
    } catch (requestError) {
      setMessage(requestError instanceof Error
        ? requestError.message
        : 'Unable to create your account. Please try again.')
      setMessageType('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="auth-page">
      <section className="auth-card" aria-labelledby="register-title">
        <div className="auth-aside">
          <span className="auth-eyebrow">SECE MARKET</span>
          <h1>A little closer to what you’re looking for.</h1>
          <p>Create an account to explore the catalog or share products of your own.</p>
          <div className="auth-aside-note">
            <span aria-hidden="true">✦</span>
            Buyer and seller accounts, all in one place.
          </div>
        </div>

        <div className="auth-content">
          <div className="auth-heading">
            <span className="auth-kicker">GET STARTED</span>
            <h2 id="register-title">Create your account</h2>
            <p>It only takes a moment to get started.</p>
          </div>

          <form className="auth-form" onSubmit={handleSubmit} noValidate>
            <div className="auth-field">
              <label htmlFor="register-username">Username</label>
              <input
                id="register-username"
                name="username"
                autoComplete="username"
                placeholder="e.g. river_market"
                value={form.username}
                onChange={(event) => updateField('username', event.target.value)}
                aria-invalid={Boolean(errors.username)}
                aria-describedby={errors.username ? 'register-username-error' : 'register-username-help'}
              />
              {errors.username
                ? <span className="auth-field-error" id="register-username-error">{errors.username}</span>
                : <span className="auth-field-help" id="register-username-help">3–30 letters, numbers, or underscores.</span>}
            </div>

            <div className="auth-field">
              <label htmlFor="register-email">Email address</label>
              <input
                id="register-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={(event) => updateField('email', event.target.value)}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'register-email-error' : undefined}
              />
              {errors.email && <span className="auth-field-error" id="register-email-error">{errors.email}</span>}
            </div>

            <div className="auth-field">
              <label htmlFor="register-password">Password</label>
              <input
                id="register-password"
                name="password"
                type="password"
                autoComplete="new-password"
                placeholder="Create a strong password"
                value={form.password}
                onChange={(event) => updateField('password', event.target.value)}
                aria-invalid={Boolean(errors.password)}
                aria-describedby={errors.password ? 'register-password-error' : 'register-password-help'}
              />
              {errors.password
                ? <span className="auth-field-error" id="register-password-error">{errors.password}</span>
                : <span className="auth-field-help" id="register-password-help">8–72 characters with uppercase, lowercase, and a number.</span>}
            </div>

            <fieldset className="role-picker">
              <legend>I’m joining as a</legend>
              <label className={form.role === 'buyer' ? 'role-option is-selected' : 'role-option'}>
                <input
                  type="radio"
                  name="role"
                  value="buyer"
                  checked={form.role === 'buyer'}
                  onChange={() => updateField('role', 'buyer')}
                />
                <span className="role-option-icon" aria-hidden="true">⌕</span>
                <span><strong>Buyer</strong><small>Explore products</small></span>
              </label>
              <label className={form.role === 'seller' ? 'role-option is-selected' : 'role-option'}>
                <input
                  type="radio"
                  name="role"
                  value="seller"
                  checked={form.role === 'seller'}
                  onChange={() => updateField('role', 'seller')}
                />
                <span className="role-option-icon" aria-hidden="true">↗</span>
                <span><strong>Seller</strong><small>Manage listings</small></span>
              </label>
            </fieldset>

            <button className="auth-submit" type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Creating account…' : 'Create account'}
              {!isSubmitting && <span aria-hidden="true">→</span>}
            </button>
            {message && (
              <p className={`auth-message auth-message-${messageType}`} role={messageType === 'error' ? 'alert' : 'status'}>
                {message}
                {messageType === 'success' && <> <Link to="/support">Sign in</Link></>}
              </p>
            )}
          </form>

          <p className="auth-switch">
            Already have an account? <Link to="/support">Sign in</Link>
          </p>
        </div>
      </section>
    </div>
  )
}

export default Signup
