import { Link } from 'react-router-dom'

import Navbar from '../components/Navbar'
import SocialLinks from '../components/SocialLinks'

import {
  HeartHandshake,
  Apple,
  Sprout,
} from 'lucide-react'

const Home = () => {
  return (
    <div className="home-page">

      <Navbar />

      {/* =========================================
          HERO SECTION
      ========================================= */}

      <section className="hero">

        {/* Background image */}
        <div className="hero-background" />

        {/* Green overlay */}
        <div className="hero-overlay" />

        <div className="hero-content">

          <h1>
            Donate <span>Food,</span>
            <br />
            Share <span>Warmth!</span>
          </h1>

          <p>
            Donate today to provide vital nourishment to struggling families.
          </p>

          <Link to="/donate" className="primary-button">
            Donate Now
          </Link>

          <SocialLinks />

        </div>
      </section>


      {/* =========================================
          ABOUT SECTION
      ========================================= */}

      <section className="about-section">

        <div className="about-container">

          <h2>
            Feeding <span>Hope</span>, Nourishing <span>Lives</span>
          </h2>

          <p>
            We work tirelessly to eliminate this gap by sourcing, storing,
            and distributing millions of pounds of food annually through a
            network of local pantries, soup kitchens, and community programs.
            We are a reflection of the caring community we serve. Whether you
            choose to volunteer your time, donate funds, or organize a food
            drive, you become a critical part of the solution. Together, we
            can ensure that every neighbor has a place at the table.
          </p>

        </div>

      </section>


      {/* =========================================
          VALUES SECTION
      ========================================= */}

      <section className="values-section">

        <div className="value-card">
          <div className="value-icon">
            <HeartHandshake size={48} />
          </div>

          <h3>Fundamental Dignity</h3>

          <p>
            We operate on the principle that nutritious food
            is a fundamental right.
          </p>
        </div>


        <div className="value-card">
          <div className="value-icon">
            <Apple size={48} />
          </div>

          <h3>We Commit To Health</h3>

          <p>
            We intentionally prioritize the sourcing and
            distribution of nutritious food.
          </p>
        </div>


        <div className="value-card">
          <div className="value-icon">
            <Sprout size={48} />
          </div>

          <h3>Long-term Stability</h3>

          <p>
            Our goal is to offer more than just a meal—we
            provide a foundation for stability.
          </p>
        </div>

      </section>


      {/*
          CONTACT CTA */}

      <section className="contact-hero">

        <div className="contact-overlay" />

        <div className="contact-content">

          <h2>
            Lend Us <span>Your Hand</span>
          </h2>

          <p>
            We rely on volunteers, donors, and businesses
            to keep our operations running efficiently.
          </p>

          <Link to="/contact" className="primary-button">
            Contact Us
          </Link>

        </div>

      </section>

    </div>
  )
}

export default Home
