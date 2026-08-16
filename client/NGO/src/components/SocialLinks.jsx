import { Mail } from 'lucide-react'

const SocialLinks = () => {
  return (
    <div className="social-links">

      {/* Gmail */}
      <a
        href="mailto:nonprofit@gmail.com"
        className="social-item"
      >
        <div className="social-icon">
          <Mail size={32} />
        </div>

        <div>
          <h3>Gmail</h3>
          <p>nonprofit@gmail.com</p>
        </div>
      </a>

      {/* Instagram */}
      <a
        href="https://www.instagram.com/non.profit/"
        target="_blank"
        rel="noopener noreferrer"
        className="social-item"
      >
        <div className="social-icon">
          <span aria-hidden="true">◎</span>
        </div>

        <div>
          <h3>Instagram</h3>
          <p>non.profit</p>
        </div>
      </a>

      {/* Facebook */}
      <a
        href="https://www.facebook.com/non.profit"
        target="_blank"
        rel="noopener noreferrer"
        className="social-item"
      >
        <div className="social-icon">
          <span aria-hidden="true">f</span>
        </div>

        <div>
          <h3>Facebook</h3>
          <p>non.profit</p>
        </div>
      </a>

    </div>
  )
}

export default SocialLinks
