
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

function EmployerApplications() {
  const [applications, setApplications] = useState([])
  const [jobs, setJobs] = useState([])
  const [applicants, setApplicants] = useState({})
  const [loading, setLoading] = useState(true)
  const [message, setMessage] = useState('')
  const [updatingId, setUpdatingId] = useState(null)

  const user = JSON.parse(localStorage.getItem('loggedInUser') || 'null')

  useEffect(() => {
    if (user && user.role === 'EMPLOYER') {
      fetchData()
    } else {
      setLoading(false)
    }
  }, [])

  const fetchData = async () => {
    try {
      const [applicationResponse, jobResponse] = await Promise.all([
        fetch(`/api/applications/employer/${user.id}`),
        fetch('/api/jobs/all')
      ])

      if (!applicationResponse.ok || !jobResponse.ok) {
        throw new Error('Unable to load applications.')
      }

      const applicationData = await applicationResponse.json()
      const jobData = await jobResponse.json()

      setApplications(applicationData)
      setJobs(jobData)

      const uniqueApplicantIds = [
        ...new Set(applicationData.map(application => application.jobSeekerId))
      ]

      const applicantResults = await Promise.all(
        uniqueApplicantIds.map(async id => {
          const response = await fetch(
            `/api/auth/user/${id}`
          )

          if (!response.ok) {
            return [id, null]
          }

          const applicant = await response.json()
          return [id, applicant]
        })
      )

      setApplicants(Object.fromEntries(applicantResults))

    } catch (error) {
      setMessage('Cannot connect to server. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const getJob = (jobId) => {
    return jobs.find(job => job.id === jobId)
  }

  const updateStatus = async (applicationId, status) => {
    setUpdatingId(applicationId)
    setMessage('')

    try {
      const response = await fetch(
        `/api/applications/status/${applicationId}`,
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ status })
        }
      )

      if (!response.ok) {
        const errorText = await response.text()
        throw new Error(errorText || 'Unable to update application.')
      }

      const updatedApplication = await response.json()

      setApplications(previousApplications =>
        previousApplications.map(application =>
          application.id === applicationId
            ? updatedApplication
            : application
        )
      )

      setMessage(`Application ${status.toLowerCase()} successfully!`)

    } catch (error) {
      setMessage(error.message || 'Unable to update application.')
    } finally {
      setUpdatingId(null)
    }
  }

  return (
    <div className="dashboard-page">

      <nav className="dashboard-navbar">
        <h2 className="logo">Job<span>Connect</span></h2>

        <div className="dashboard-nav-links">
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/manage-jobs">Manage Jobs</Link>
        </div>
      </nav>

      <div className="dashboard-container">

        <div className="dashboard-welcome">
          <div>
            <p>EMPLOYER WORKSPACE</p>
            <h1>Received Applications 📋</h1>
            <span>
              Review candidates who have applied for your job postings.
            </span>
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

        {loading ? (
          <h3>Loading applications...</h3>
        ) : !user || user.role !== 'EMPLOYER' ? (
          <div className="dashboard-card">
            <h3>Please login as an Employer.</h3>
            <Link to="/login">Go to Login</Link>
          </div>
        ) : applications.length === 0 ? (
          <div className="dashboard-card">
            <h3>No applications received yet.</h3>
            <p>Applications from job seekers will appear here.</p>
            <Link to="/manage-jobs">Manage Your Jobs →</Link>
          </div>
        ) : (
          <div className="dashboard-cards">

            {applications.map(application => {
              const job = getJob(application.jobId)
              const applicant = applicants[application.jobSeekerId]

              return (
                <div className="dashboard-card" key={application.id}>

                  <h3>{job ? job.jobTitle : `Job #${application.jobId}`}</h3>

                  <p>
                    <strong>Company:</strong>{' '}
                    {job ? job.companyName : 'Not available'}
                  </p>

                  <hr />

                  <h3>👤 Applicant Details</h3>

                  <p>
                    <strong>Full Name:</strong>{' '}
                    {applicant ? applicant.fullName : 'Not available'}
                  </p>

                  <p>
                    <strong>Email:</strong>{' '}
                    {applicant ? applicant.email : 'Not available'}
                  </p>

                  <p>
                    <strong>Applicant ID:</strong> {application.jobSeekerId}
                  </p>

                  <p>
                    <strong>Applied On:</strong>{' '}
                    {application.appliedAt
                      ? new Date(application.appliedAt).toLocaleString()
                      : 'Not available'}
                  </p>

                  <p>
                    <strong>Status:</strong>{' '}
                    <span style={{
                      color:
                        application.status === 'APPROVED'
                          ? 'green'
                          : application.status === 'REJECTED'
                            ? 'red'
                            : '#d18a00',
                      fontWeight: 'bold'
                    }}>
                      {application.status}
                    </span>
                  </p>

                  <p><strong>Cover Letter:</strong></p>
                  <p>{application.coverLetter}</p>

                  {application.status === 'PENDING' && (
                    <div style={{
                      display: 'flex',
                      gap: '10px',
                      flexWrap: 'wrap'
                    }}>
                      <button
                        onClick={() => updateStatus(application.id, 'APPROVED')}
                        disabled={updatingId !== null}
                      >
                        {updatingId === application.id
                          ? 'Updating...'
                          : 'Approve ✓'}
                      </button>

                      <button
                        onClick={() => updateStatus(application.id, 'REJECTED')}
                        disabled={updatingId !== null}
                        style={{ background: '#d9534f' }}
                      >
                        {updatingId === application.id
                          ? 'Updating...'
                          : 'Reject ✕'}
                      </button>
                    </div>
                  )}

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

export default EmployerApplications

