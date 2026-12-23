
import { Link, useNavigate } from 'react-router-dom'

function Dashboard() {
  const navigate = useNavigate()
  const user = JSON.parse(localStorage.getItem('loggedInUser') || 'null')

  const handleLogout = () => {
    localStorage.removeItem('loggedInUser')
    navigate('/login')
  }

  if (!user) {
    return (
      <div className="auth-page">
        <div className="auth-card">
          <h2>Please Login</h2>
          <p>You need to login to access your dashboard.</p>
          <Link to="/login">Go to Login</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="dashboard-page">
      <nav className="dashboard-navbar">
        <h2 className="logo">Job<span>Connect</span></h2>
        <div className="dashboard-nav-links">
          <span>Welcome, {user.fullName}</span>
          <button onClick={handleLogout}>Logout</button>
        </div>
      </nav>

      <div className="dashboard-container">
        <div className="dashboard-welcome">
          <div>
            <p>YOUR PERSONAL WORKSPACE</p>
            <h1>Welcome, {user.fullName}! 👋</h1>
            <span>
              {user.role === 'EMPLOYER'
                ? 'Manage your job postings and discover talented candidates.'
                : 'Explore opportunities and take the next step in your career.'}
            </span>
          </div>
        </div>

        {user.role === 'EMPLOYER' ? (
          <div className="dashboard-cards">
            <div className="dashboard-card">
              <h3>➕ Post a Job</h3>
              <p>Create new job opportunities for candidates.</p>
              <button onClick={() => navigate('/add-job')}>Post Job →</button>
            </div>

            <div className="dashboard-card">
              <h3>📋 Manage Jobs</h3>
              <p>View and manage your posted jobs.</p>
              <button onClick={() => navigate('/manage-jobs')}>Manage Jobs →</button>
            </div>

            <div className="dashboard-card">
              <h3>👥 View Applications</h3>
              <p>Review applications received from job seekers.</p>
              <button onClick={() => navigate('/employer-applications')}>
                View Applications →
              </button>
            </div>
          </div>
        ) : (
          <div className="dashboard-cards">
            <div className="dashboard-card">
              <h3>🔍 Browse Jobs</h3>
              <p>Explore available jobs and find your dream opportunity.</p>
              <button onClick={() => navigate('/browse-jobs')}>Browse Jobs →</button>
            </div>

            <div className="dashboard-card">
              <h3>📋 My Applications</h3>
              <p>View your submitted applications and track their status.</p>
              <button onClick={() => navigate('/my-applications')}>
                View Applications →
              </button>
            </div>

            <div className="dashboard-card">
              <h3>⭐ Saved Jobs</h3>
              <p>Keep track of jobs you are interested in.</p>
              <button onClick={() => navigate('/saved-jobs')}>
                View Saved Jobs →
              </button>
            </div>

            <div className="dashboard-card">
              <h3>👤 My Profile</h3>
              <p>View and manage your personal profile.</p>
              <button onClick={() => navigate('/my-profile')}>
                View Profile →
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Dashboard

