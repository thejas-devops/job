
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

function Login() {
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [success, setSuccess] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleLogin = async (e) => {
    e.preventDefault()
    setMessage('')
    setSuccess(false)
    setLoading(true)

    try {
      const response = await fetch('/api/auth/user-details', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          email,
          password
        })
      })

      const result = await response.json()

      if (response.ok && result.fullName) {

        // Save logged-in user details
        localStorage.setItem('loggedInUser', JSON.stringify(result))

        setSuccess(true)
        setMessage('Login successful! Welcome to JobConnect.')

        setTimeout(() => {
          navigate('/dashboard')
        }, 1500)

      } else {
        setMessage(result.message || 'Invalid email or password!')
      }

    } catch (error) {
      setMessage('Cannot connect to server. Please check your backend.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1>Welcome Back!</h1>

        <p className="auth-subtitle">
          Login to your JobConnect account
        </p>

        <form onSubmit={handleLogin}>
          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit" className="auth-btn" disabled={loading}>
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        {message && (
          <p style={{
            textAlign: 'center',
            marginTop: '20px',
            color: success ? '#079e8d' : '#d93025'
          }}>
            {message}
          </p>
        )}

        <p className="auth-switch">
          Don't have an account? <Link to="/register">Register here</Link>
        </p>

        <Link to="/" className="back-home">← Back to Home</Link>
      </div>
    </div>
  )
}

export default Login

