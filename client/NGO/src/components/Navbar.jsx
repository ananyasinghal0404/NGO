import { LayoutDashboard } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import logo from '../assets/logo.jpg'

const Navbar = () => {
  const location = useLocation()

  return (
    <nav className="navbar">

      {/* Logo */}
      <Link to="/home" className="navbar-logo">
        <img src={logo} alt="Share Here" />
      </Link>

      {/* Navigation */}
      <div className="nav-right">

        <Link
          to="/home"
          className={`nav-link ${
            location.pathname === '/home' ? 'active' : ''
          }`}
        >
          Home
        </Link>

        <Link
          to="/contact"
          className={`nav-link ${
            location.pathname === '/contact' ? 'active' : ''
          }`}
        >
          Contact
        </Link>

        <Link
          to="/dashboard"
          className="dashboard-button"
          title="Dashboard"
          aria-label="Dashboard"
        >
          <LayoutDashboard size={21} />
        </Link>

      </div>
    </nav>
  )
}

export default Navbar
