
import { useState } from 'react'
import { Link } from 'react-router-dom'

function MyProfile() {
  const user = JSON.parse(localStorage.getItem('loggedInUser') || 'null')

  const [fullName, setFullName] = useState(user?.fullName || '')
  const [email, setEmail] = useState(user?.email || '')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  if (!user) {
    return (
      <div className="dashboard-page">
        <div className="dashboard-container">
          <h2>Please login to view your profile.</h2>
          <Link to="/login">Go to Login</Link>
        </div>
      </div>
    )
  }

  const handleUpdate = async (event) => {
    event.preventDefault()
    setMessage('')
    setLoading(true)

    try {
      const response = await fetch(
        `/api/auth/update/${user.id}`,
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            fullName,
            email
          })
        }
      )

      if (!response.ok) {
        const errorText = await response.text()
        throw new Error(errorText || 'Unable to update profile.')
      }

      const updatedUser = await response.json()

      localStorage.setItem('loggedInUser', JSON.stringify(updatedUser))

      setFullName(updatedUser.fullName)
      setEmail(updatedUser.email)
      setMessage('Profile updated successfully! 🎉')

    } catch (error) {
      setMessage(error.message || 'Unable to update profile.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="dashboard-page">
      <nav className="dashboard-navbar">
        <h2 className="logo">Job<span>Connect</span></h2>
        <div className="dashboard-nav-links">
          <Link to="/dashboard">Dashboard</Link>
        </div>
      </nav>

      <div className="dashboard-container">
        <div className="dashboard-welcome">
          <div>
            <p>PERSONAL INFORMATION</p>
            <h1>My Profile 👤</h1>
            <span>Edit your JobConnect account details.</span>
          </div>
        </div>

        <div className="dashboard-card">
          <h2>Edit Profile Information</h2>

          {message && (
            <p style={{
              color: message.includes('successfully') ? 'green' : 'red',
              fontWeight: 'bold',
              marginTop: '15px'
            }}>
              {message}
            </p>
          )}

          <form onSubmit={handleUpdate} style={{ marginTop: '25px' }}>
            <div style={{ marginBottom: '20px' }}>
              <label><strong>Full Name</strong></label>
              <input
                type="text"
                value={fullName}
                onChange={(event) => setFullName(event.target.value)}
                required
                style={{
                  display: 'block',
                  width: '100%',
                  padding: '12px',
                  marginTop: '8px',
                  boxSizing: 'border-box'
                }}
              />
            </div>

            <div style={{ marginBottom: '20px' }}>
              <label><strong>Email Address</strong></label>
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
                style={{
                  display: 'block',
                  width: '100%',
                  padding: '12px',
                  marginTop: '8px',
                  boxSizing: 'border-box'
                }}
              />
            </div>

            <p><strong>Account Role:</strong> {user.role}</p>
            <p><strong>User ID:</strong> {user.id}</p>

            <button
              type="submit"
              disabled={loading}
              style={{ marginTop: '20px' }}
            >
              {loading ? 'Saving...' : 'Save Changes'}
            </button>
          </form>
        </div>

        <Link to="/dashboard" className="back-home">
          ← Back to Dashboard
        </Link>
      </div>
    </div>
  )
}

export default MyProfile

