import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

function ManageJobs() {
  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(true)
  const [message, setMessage] = useState('')

  const user = JSON.parse(localStorage.getItem('loggedInUser') || 'null')

  useEffect(() => {
    fetchJobs()
  }, [])

  const fetchJobs = async () => {
    try {
      const response = await fetch('/api/jobs/all')

      if (!response.ok) {
        throw new Error('Unable to load jobs')
      }

      const data = await response.json()
      setJobs(data)
    } catch (error) {
      setMessage('Cannot connect to server. Please check your backend.')
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this job?'
    )

    if (!confirmDelete) return

    try {
      const response = await fetch(
        `/api/jobs/delete/${id}`,
        { method: 'DELETE' }
      )

      if (response.ok) {
        setJobs(jobs.filter(job => job.id !== id))
        setMessage('Job deleted successfully!')
      } else {
        setMessage('Unable to delete job.')
      }
    } catch (error) {
      setMessage('Cannot connect to server.')
    }
  }

  if (!user || user.role !== 'EMPLOYER') {
    return (
      <div className="auth-page">
        <div className="auth-card">
          <h1>Access Denied</h1>
          <p>Only employers can manage jobs.</p>
          <Link to="/dashboard">Back to Dashboard</Link>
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
        </div>
      </nav>

      <div className="dashboard-container">
        <div className="dashboard-welcome">
          <div>
            <p>EMPLOYER DASHBOARD</p>
            <h1>Manage Your Jobs 💼</h1>
            <span>View and manage your posted job opportunities.</span>
          </div>
        </div>

        {message && <p>{message}</p>}

        {loading ? (
          <h3>Loading jobs...</h3>
        ) : jobs.length === 0 ? (
          <div className="dashboard-card">
            <h3>No jobs posted yet.</h3>
            <p>Start by posting your first job opportunity.</p>
            <Link to="/add-job">
              <button>Post a Job →</button>
            </Link>
          </div>
        ) : (
          <div className="dashboard-cards">
            {jobs
              .filter(job => job.employerId === user.id)
              .map(job => (
                <div className="dashboard-card" key={job.id}>
                  <h3>{job.jobTitle}</h3>
                  <p><strong>Company:</strong> {job.companyName}</p>
                  <p><strong>Location:</strong> {job.location}</p>
                  <p><strong>Job Type:</strong> {job.jobType}</p>
                  <p><strong>Salary:</strong> {job.salary}</p>
                  <p><strong>Skills:</strong> {job.skills}</p>
                  <p>{job.description}</p>

                  <button onClick={() => handleDelete(job.id)}>
                    Delete Job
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

export default ManageJobs
