import { Routes, Route } from 'react-router-dom'

import SplashScreen from './components/SplashScreen'
import Home from './pages/Home'
import Donate from './pages/Donate'
import Contact from './pages/Contact'
import Dashboard from './pages/DashBoard'

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<SplashScreen />} />
      <Route path="/home" element={<Home />} />
      <Route path="/donate" element={<Donate />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/dashboard" element={<Dashboard />} />
    </Routes>
  )
}

export default App
