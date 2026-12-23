
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

function AddJob() {
  const navigate = useNavigate()

  const [job, setJob] = useState({
    jobTitle: '',
    companyName: '',
    location: '',
    jobType: '',
    salary: '',
    description: '',
    skills: ''
  })

  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setJob({
      ...job,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setMessage('')
    setLoading(true)

    try {
      const user = JSON.parse(localStorage.getItem('loggedInUser') || 'null')

      if (!user || user.role !== 'EMPLOYER') {
        setMessage('Only employers can post jobs.')
        setLoading(false)
        return
      }

      const response = await fetch('/api/jobs/add', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          ...job,
          employerId: user.id
        })
      })

      if (response.ok) {
        setMessage('Job posted successfully!')

        setTimeout(() => {
          navigate('/dashboard')
        }, 1500)
      } else {
        setMessage('Unable to post job. Please try again.')
      }

    } catch (error) {
      setMessage('Cannot connect to server. Check your backend.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-card add-job-card">

        <h1>Post a New Job 💼</h1>

        <p className="auth-subtitle">
          Find the right candidate for your company.
        </p>

        <form onSubmit={handleSubmit}>

          <label>Job Title</label>
          <input
            type="text"
            name="jobTitle"
            placeholder="Example: Java Developer"
            value={job.jobTitle}
            onChange={handleChange}
            required
          />

          <label>Company Name</label>
          <input
            type="text"
            name="companyName"
            placeholder="Enter company name"
            value={job.companyName}
            onChange={handleChange}
            required
          />

          <label>Job Location</label>
          <input
            type="text"
            name="location"
            placeholder="Example: Trichy"
            value={job.location}
            onChange={handleChange}
            required
          />

          <label>Job Type</label>
          <select
            name="jobType"
            value={job.jobType}
            onChange={handleChange}
            required
          >
            <option value="">Select job type</option>
            <option value="Full-time">Full-time</option>
            <option value="Part-time">Part-time</option>
            <option value="Internship">Internship</option>
            <option value="Remote">Remote</option>
          </select>

          <label>Salary</label>
          <input
            type="text"
            name="salary"
            placeholder="Example: ₹20,000 - ₹30,000"
            value={job.salary}
            onChange={handleChange}
            required
          />

          <label>Job Description</label>
          <textarea
            name="description"
            placeholder="Describe the job responsibilities..."
            value={job.description}
            onChange={handleChange}
            rows="5"
            required
          />

          <label>Required Skills</label>
          <textarea
            name="skills"
            placeholder="Example: Java, Spring Boot, MySQL"
            value={job.skills}
            onChange={handleChange}
            rows="3"
            required
          />

          <button type="submit" className="auth-btn" disabled={loading}>
            {loading ? 'Posting Job...' : 'Post Job'}
          </button>

        </form>

        {message && (
          <p style={{ textAlign: 'center', marginTop: '20px' }}>
            {message}
          </p>
        )}

        <Link to="/dashboard" className="back-home">
          ← Back to Dashboard
        </Link>

      </div>
    </div>
  )
}

export default AddJob

