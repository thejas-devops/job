
import { Link } from 'react-router-dom'

function SavedJobs() {
  const user = JSON.parse(localStorage.getItem('loggedInUser') || 'null')

  const savedJobs = JSON.parse(
    localStorage.getItem(`savedJobs_${user?.id}`) || '[]'
  )

  const removeSavedJob = (jobId) => {
    const updatedJobs = savedJobs.filter(job => job.id !== jobId)

    localStorage.setItem(
      `savedJobs_${user.id}`,
      JSON.stringify(updatedJobs)
    )

    window.location.reload()
  }

  if (!user) {
    return (
      <div className="dashboard-page">
        <div className="dashboard-container">
          <h2>Please login to view saved jobs.</h2>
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
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/browse-jobs">Browse Jobs</Link>
        </div>
      </nav>

      <div className="dashboard-container">
        <div className="dashboard-welcome">
          <div>
            <p>YOUR FAVOURITE OPPORTUNITIES</p>
            <h1>Saved Jobs ⭐</h1>
            <span>Keep track of jobs you are interested in.</span>
          </div>
        </div>

        {savedJobs.length === 0 ? (
          <div className="dashboard-card">
            <h3>No saved jobs yet!</h3>
            <p>Browse jobs and save the opportunities you like.</p>
            <Link to="/browse-jobs">Explore Jobs →</Link>
          </div>
        ) : (
          <div className="dashboard-cards">
            {savedJobs.map(job => (
              <div className="dashboard-card" key={job.id}>
                <h3>{job.jobTitle}</h3>

                <p><strong>Company:</strong> {job.companyName}</p>
                <p><strong>Location:</strong> {job.location}</p>
                <p><strong>Job Type:</strong> {job.jobType}</p>
                <p><strong>Salary:</strong> {job.salary}</p>

                <button
                  onClick={() => removeSavedJob(job.id)}
                  style={{ background: '#d9534f', marginTop: '15px' }}
                >
                  Remove from Saved Jobs ✕
                </button>
              </div>
            ))}
          </div>
        )}

        <Link to="/dashboard" className="back-home">
          ← Back to Dashboard
        </Link>
      </div>
    </div>
  )
}

export default SavedJobs

