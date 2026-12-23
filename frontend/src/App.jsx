
import { Link, Routes, Route } from 'react-router-dom'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import AddJob from './pages/AddJob'
import ManageJobs from './pages/ManageJobs'
import BrowseJobs from './pages/BrowseJobs'
import MyApplications from './pages/MyApplications'
import EmployerApplications from './pages/EmployerApplications'
import MyProfile from './pages/MyProfile'
import SavedJobs from './pages/SavedJobs'
import JobDetails from './pages/JobDetails'
import './App.css'

function Home() {
  return (
    <div className="app">
      <nav className="navbar">
        <div className="logo">Job<span>Connect</span></div>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#jobs">Find Jobs</a>
          <a href="#about">About</a>
        </div>

        <div className="nav-buttons">
          <Link to="/login">
            <button className="login-btn">Login</button>
          </Link>

          <Link to="/register">
            <button className="register-btn">Register</button>
          </Link>
        </div>
      </nav>

      <section className="hero-section" id="home">
        <div className="hero-content">
          <p className="tagline">YOUR CAREER STARTS HERE</p>

          <h1>
            Find Your <span>Dream Job</span> Today
          </h1>

          <p className="hero-description">
            Discover exciting career opportunities, connect with employers,
            and take the next step towards your professional future.
          </p>

          <div className="hero-buttons">
            <a href="#jobs">
              <button className="primary-btn">Find a Job</button>
            </a>

            <Link to="/register">
              <button className="secondary-btn">Post a Job</button>
            </Link>
          </div>

          <div className="hero-stats">
            <div>
              <h3>500+</h3>
              <p>Jobs Available</p>
            </div>

            <div>
              <h3>200+</h3>
              <p>Companies</p>
            </div>

            <div>
              <h3>1K+</h3>
              <p>Job Seekers</p>
            </div>
          </div>
        </div>

        <div className="hero-card">
          <div className="card-icon">💼</div>
          <h2>Build Your Future</h2>
          <p>Great opportunities are waiting for you.</p>

          <div className="job-preview">
            <span>💻</span>
            <div>
              <h4>Software Developer</h4>
              <p>Full Time · IT Industry</p>
            </div>
          </div>

          <div className="job-preview">
            <span>📊</span>
            <div>
              <h4>Web Developer</h4>
              <p>Full Time · Technology</p>
            </div>
          </div>
        </div>
      </section>

      <section className="jobs-section" id="jobs">
        <p className="tagline">EXPLORE OPPORTUNITIES</p>
        <h2>Popular Job Categories</h2>

        <div className="category-container">
          <div className="category-card">
            <span>💻</span>
            <h3>IT & Software</h3>
            <p>Development and technology jobs</p>
          </div>

          <div className="category-card">
            <span>📈</span>
            <h3>Marketing</h3>
            <p>Digital marketing and sales jobs</p>
          </div>

          <div className="category-card">
            <span>🎨</span>
            <h3>Design</h3>
            <p>Creative and design opportunities</p>
          </div>

          <div className="category-card">
            <span>💼</span>
            <h3>Business</h3>
            <p>Business and management jobs</p>
          </div>
        </div>
      </section>

      <section className="about-section" id="about">
        <h2>Connecting Talent With Opportunity</h2>
        <p>
          JobConnect helps job seekers find suitable opportunities and
          employers discover talented candidates.
        </p>
      </section>

      <footer>
        <h3>JobConnect</h3>
        <p>Find opportunities. Build your future.</p>
        <p>© 2026 JobConnect. All rights reserved.</p>
      </footer>
    </div>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/add-job" element={<AddJob />} />
      <Route path="/manage-jobs" element={<ManageJobs />} />
      <Route path="/browse-jobs" element={<BrowseJobs />} />
      <Route path="/my-applications" element={<MyApplications />} />
      <Route path="/employer-applications" element={<EmployerApplications />} />
      <Route path="/my-profile" element={<MyProfile />} />
      <Route path="/saved-jobs" element={<SavedJobs />} />
      <Route path="/job-details/:id" element={<JobDetails />} />
    </Routes>
  )
}

export default App
