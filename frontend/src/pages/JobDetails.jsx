
import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'

function JobDetails() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [job, setJob] = useState(null)
  const [loading, setLoading] = useState(true)
  const [message, setMessage] = useState('')
  const [coverLetter, setCoverLetter] = useState('')
  const [showApplyForm, setShowApplyForm] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  const user = JSON.parse(localStorage.getItem('loggedInUser') || 'null')

  useEffect(() => {
    fetchJobDetails()
  }, [id])

  const fetchJobDetails = async () => {
    try {
      const response = await fetch(`/api/jobs/${id}`)

      if (!response.ok) {
        throw new Error('Job not found.')
      }

      const data = await response.json()
      setJob(data)
    } catch (error) {
      setMessage(error.message || 'Unable to load job details.')
    } finally {
      setLoading(false)
    }
  }

  const handleApply = async (e) => {
    e.preventDefault()

    if (!user || user.role !== 'JOB_SEEKER') {
      setMessage('Please login as a Job Seeker to apply.')
      return
    }

    if (!coverLetter.trim()) {
      setMessage('Please enter your cover letter.')
      return
    }

    setSubmitting(true)
    setMessage('')

    try {
      const response = await fetch(
        '/api/applications/apply',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            jobId: job.id,
            jobSeekerId: user.id,
            coverLetter: coverLetter
          })
        }
      )

      if (!response.ok) {
        const errorText = await response.text()
        throw new Error(errorText || 'Application failed.')
      }

      setMessage('Application submitted successfully! 🎉')
      setCoverLetter('')
      setShowApplyForm(false)

    } catch (error) {
      setMessage(error.message || 'Unable to submit application.')
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return (
      <div className="dashboard-page">
        <div className="dashboard-container">
          <h2>Loading job details...</h2>
        </div>
      </div>
    )
  }

  if (!job) {
    return (
      <div className="dashboard-page">
        <div className="dashboard-container">
          <h2>Job not found.</h2>
          <Link to="/browse-jobs">← Back to Browse Jobs</Link>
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
          <Link to="/saved-jobs">Saved Jobs ⭐</Link>
        </div>
      </nav>

      <div className="dashboard-container">

        <div className="dashboard-welcome">
          <div>
            <p>JOB OPPORTUNITY</p>
            <h1>{job.jobTitle} 💼</h1>
            <span>Explore the details of this opportunity.</span>
          </div>
        </div>

        {message && (
          <p style={{
            color: message.includes('successfully') ? 'green' : 'red',
            fontWeight: 'bold',
            marginBottom: '20px'
          }}>
            {message}
          </p>
        )}

        <div className="dashboard-card">

          <h2>{job.jobTitle}</h2>

          <p><strong>Company:</strong> {job.companyName}</p>
          <p><strong>Location:</strong> {job.location}</p>
          <p><strong>Job Type:</strong> {job.jobType}</p>
          <p><strong>Salary:</strong> {job.salary}</p>

          <hr />

          <h3>Job Description</h3>
          <p>{job.description}</p>

          <h3>Required Skills</h3>
          <p>{job.skills}</p>

          {user?.role === 'JOB_SEEKER' && (
            <button
              onClick={() => {
                setShowApplyForm(!showApplyForm)
                setMessage('')
              }}
              style={{ marginTop: '15px' }}
            >
              {showApplyForm ? 'Cancel Application' : 'Apply Now →'}
            </button>
          )}

          {!user && (
            <p>
              Please <Link to="/login">login</Link> as a Job Seeker to apply.
            </p>
          )}

          {user && user.role !== 'JOB_SEEKER' && (
            <p>Login as a Job Seeker to apply for this job.</p>
          )}

          {showApplyForm && (
            <form onSubmit={handleApply} style={{ marginTop: '25px' }}>

              <label><strong>Cover Letter</strong></label>

              <textarea
                value={coverLetter}
                onChange={(e) => setCoverLetter(e.target.value)}
                placeholder="Write why you are suitable for this job..."
                rows="6"
                required
                style={{
                  width: '100%',
                  padding: '12px',
                  marginTop: '10px',
                  marginBottom: '15px',
                  borderRadius: '8px',
                  border: '1px solid #ccc',
                  boxSizing: 'border-box',
                  fontSize: '15px'
                }}
              />

              <button type="submit" disabled={submitting}>
                {submitting ? 'Submitting...' : 'Submit Application'}
              </button>

            </form>
          )}

        </div>

        <Link to="/browse-jobs" className="back-home">
          ← Back to Browse Jobs
        </Link>

      </div>
    </div>
  )
}

export default JobDetails

