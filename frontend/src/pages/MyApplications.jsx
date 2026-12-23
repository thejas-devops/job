
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

function MyApplications() {
  const [applications, setApplications] = useState([])
  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(true)
  const [message, setMessage] = useState('')

  const user = JSON.parse(localStorage.getItem('loggedInUser') || 'null')

  useEffect(() => {
    if (user && user.role === 'JOB_SEEKER') {
      fetchData()
    } else {
      setLoading(false)
    }
  }, [])

  const fetchData = async () => {
    try {
      const [applicationResponse, jobResponse] = await Promise.all([
        fetch(`/api/applications/seeker/${user.id}`),
        fetch('/api/jobs/all')
      ])

      if (!applicationResponse.ok || !jobResponse.ok) {
        throw new Error('Unable to load applications.')
      }

      const applicationData = await applicationResponse.json()
      const jobData = await jobResponse.json()

      setApplications(applicationData)
      setJobs(jobData)
    } catch (error) {
      setMessage('Cannot connect to server. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const getJob = (jobId) => {
    return jobs.find(job => job.id === jobId)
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
            <p>YOUR CAREER JOURNEY</p>
            <h1>My Applications 📋</h1>
            <span>Track the status of the jobs you have applied for.</span>
          </div>
        </div>

        {loading ? (
          <h3>Loading applications...</h3>
        ) : !user || user.role !== 'JOB_SEEKER' ? (
          <div className="dashboard-card">
            <h3>Please login as a Job Seeker.</h3>
            <Link to="/login">Go to Login</Link>
          </div>
        ) : message ? (
          <p>{message}</p>
        ) : applications.length === 0 ? (
          <div className="dashboard-card">
            <h3>No applications yet.</h3>
            <p>Browse jobs and submit your first application!</p>
            <Link to="/browse-jobs">Browse Jobs →</Link>
          </div>
        ) : (
          <div className="dashboard-cards">
            {applications.map(application => {
              const job = getJob(application.jobId)

              return (
                <div className="dashboard-card" key={application.id}>
                  <h3>{job ? job.jobTitle : 'Job #' + application.jobId}</h3>

                  <p>
                    <strong>Company:</strong>{' '}
                    {job ? job.companyName : 'Not available'}
                  </p>

                  <p>
                    <strong>Location:</strong>{' '}
                    {job ? job.location : 'Not available'}
                  </p>

                  <p>
                    <strong>Application Status:</strong>{' '}
                    <strong>{application.status}</strong>
                  </p>

                  <p>
                    <strong>Applied On:</strong>{' '}
                    {application.appliedAt
                      ? new Date(application.appliedAt).toLocaleString()
                      : 'Not available'}
                  </p>

                  <p><strong>Your Cover Letter:</strong></p>
                  <p>{application.coverLetter}</p>
                </div>
              )
            })}
          </div>
        )}

        <Link to="/dashboard" className="back-home">
          ← Back to Dashboard
        </Link>

      </div>
    </div>
  )
}

export default MyApplications
