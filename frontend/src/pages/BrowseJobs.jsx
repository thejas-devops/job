
import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

function BrowseJobs() {
  const navigate = useNavigate()

  const [jobs, setJobs] = useState([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [message, setMessage] = useState('')

  const [selectedJob, setSelectedJob] = useState(null)
  const [coverLetter, setCoverLetter] = useState('')
  const [applyMessage, setApplyMessage] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const [savedJobs, setSavedJobs] = useState([])
  const [saveMessage, setSaveMessage] = useState('')

  const user = JSON.parse(localStorage.getItem('loggedInUser') || 'null')

  useEffect(() => {
    fetchJobs()
  }, [])

  useEffect(() => {
    if (user && user.role === 'JOB_SEEKER') {
      const storedJobs = JSON.parse(
        localStorage.getItem(`savedJobs_${user.id}`) || '[]'
      )
      setSavedJobs(storedJobs)
    }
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

  const handleSaveJob = (job) => {
    if (!user || user.role !== 'JOB_SEEKER') {
      setSaveMessage('Please login as a Job Seeker to save jobs.')
      return
    }

    const alreadySaved = savedJobs.some(
      savedJob => savedJob.id === job.id
    )

    if (alreadySaved) {
      setSaveMessage('This job is already saved.')
      return
    }

    const updatedJobs = [...savedJobs, job]

    setSavedJobs(updatedJobs)

    localStorage.setItem(
      `savedJobs_${user.id}`,
      JSON.stringify(updatedJobs)
    )

    setSaveMessage('Job saved successfully! ⭐')

    setTimeout(() => {
      setSaveMessage('')
    }, 2500)
  }

  const handleApply = async (e) => {
    e.preventDefault()

    if (!user || user.role !== 'JOB_SEEKER') {
      setApplyMessage('Please login as a Job Seeker to apply.')
      return
    }

    if (!coverLetter.trim()) {
      setApplyMessage('Please enter your cover letter.')
      return
    }

    setSubmitting(true)
    setApplyMessage('')

    try {
      const response = await fetch('/api/applications/apply', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          jobId: selectedJob.id,
          jobSeekerId: user.id,
          coverLetter: coverLetter
        })
      })

      if (!response.ok) {
        const errorText = await response.text()
        throw new Error(errorText || 'Application failed.')
      }

      setApplyMessage('Application submitted successfully! 🎉')
      setCoverLetter('')

      setTimeout(() => {
        setSelectedJob(null)
        setApplyMessage('')
      }, 1800)

    } catch (error) {
      setApplyMessage(error.message || 'Unable to submit application.')
    } finally {
      setSubmitting(false)
    }
  }

  const filteredJobs = jobs.filter(job =>
    `${job.jobTitle} ${job.companyName} ${job.location} ${job.skills}`
      .toLowerCase()
      .includes(search.toLowerCase())
  )

  return (
    <div className="dashboard-page">

      <nav className="dashboard-navbar">
        <h2 className="logo">Job<span>Connect</span></h2>

        <div className="dashboard-nav-links">
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/saved-jobs">Saved Jobs ⭐</Link>
        </div>
      </nav>

      <div className="dashboard-container">

        <div className="dashboard-welcome">
          <div>
            <p>EXPLORE OPPORTUNITIES</p>
            <h1>Find Your Dream Job 💼</h1>
            <span>Discover opportunities and take the next step in your career.</span>
          </div>
        </div>

        {saveMessage && (
          <p style={{
            color: saveMessage.includes('successfully') ? 'green' : 'red',
            fontWeight: 'bold',
            marginBottom: '15px'
          }}>
            {saveMessage}
          </p>
        )}

        <input
          type="text"
          placeholder="Search by job title, company, location or skills..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            width: '100%',
            padding: '15px',
            marginBottom: '25px',
            borderRadius: '8px',
            border: '1px solid #ccc',
            fontSize: '16px',
            boxSizing: 'border-box'
          }}
        />

        {loading ? (
          <h3>Loading jobs...</h3>
        ) : message ? (
          <p>{message}</p>
        ) : filteredJobs.length === 0 ? (
          <div className="dashboard-card">
            <h3>No jobs found.</h3>
            <p>Try another search or check again later.</p>
          </div>
        ) : (
          <div className="dashboard-cards">
            {filteredJobs.map(job => {
              const isSaved = savedJobs.some(
                savedJob => savedJob.id === job.id
              )

              return (
                <div className="dashboard-card" key={job.id}>
                  <h3>{job.jobTitle}</h3>

                  <p><strong>Company:</strong> {job.companyName}</p>
                  <p><strong>Location:</strong> {job.location}</p>
                  <p><strong>Job Type:</strong> {job.jobType}</p>
                  <p><strong>Salary:</strong> {job.salary}</p>
                  <p><strong>Skills:</strong> {job.skills}</p>
                  <p>{job.description}</p>

                  <button
                    onClick={() => navigate(`/job-details/${job.id}`)}
                    style={{ marginBottom: '10px' }}
                  >
                    View Details →
                  </button>

                  <button
                    onClick={() => handleSaveJob(job)}
                    disabled={isSaved}
                    style={{
                      background: isSaved ? '#777' : '#f0ad4e',
                      marginBottom: '10px',
                      cursor: isSaved ? 'not-allowed' : 'pointer'
                    }}
                  >
                    {isSaved ? 'Saved ✓' : '⭐ Save Job'}
                  </button>

                  <button onClick={() => {
                    setSelectedJob(job)
                    setCoverLetter('')
                    setApplyMessage('')
                  }}>
                    Apply Now →
                  </button>
                </div>
              )
            })}
          </div>
        )}

        <Link to="/dashboard" className="back-home">
          ← Back to Dashboard
        </Link>

      </div>

      {selectedJob && (
        <div style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(0,0,0,0.65)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          padding: '20px',
          zIndex: 1000
        }}>
          <div style={{
            background: 'white',
            padding: '30px',
            borderRadius: '15px',
            width: '100%',
            maxWidth: '500px',
            maxHeight: '90vh',
            overflowY: 'auto'
          }}>

            <h2>Apply for Job</h2>
            <h3>{selectedJob.jobTitle}</h3>
            <p>{selectedJob.companyName}</p>

            <form onSubmit={handleApply}>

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

              {applyMessage && (
                <p style={{
                  color: applyMessage.includes('successfully') ? 'green' : 'red',
                  fontWeight: 'bold'
                }}>
                  {applyMessage}
                </p>
              )}

              <button type="submit" disabled={submitting}>
                {submitting ? 'Submitting...' : 'Submit Application'}
              </button>

              <button
                type="button"
                onClick={() => setSelectedJob(null)}
                style={{
                  marginLeft: '10px',
                  background: '#777'
                }}
              >
                Cancel
              </button>

            </form>
          </div>
        </div>
      )}

    </div>
  )
}

export default BrowseJobs

