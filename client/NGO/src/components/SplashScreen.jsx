import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import logo from '../assets/logo.jpg'

const SplashScreen = () => {
  const navigate = useNavigate()

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/home')
    }, 1800)

    return () => clearTimeout(timer)
  }, [navigate])

  return (
    <div className="splash-screen">
      <div className="splash-content">
        <img
          src={logo}
          alt="NGO Logo"
          className="splash-logo"
        />

        <h1>Share Here</h1>

        <p>Donate Food. Share Warmth.</p>
      </div>
    </div>
  )
}

export default SplashScreen
