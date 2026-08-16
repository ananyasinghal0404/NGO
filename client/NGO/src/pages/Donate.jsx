import { useState } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import { createDonation } from '../api/donateAPI'

const Donate = () => {

  const [amount, setAmount] = useState('')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')

  const handleSubmit = async (e) => {
  e.preventDefault()

  try {
    const data = {
      name,
      email,
      amount,
    }

    await createDonation(data)

    alert('Donation submitted successfully!')
  } catch {
    alert('Something went wrong!')
  }
}


  return (
    <div className="inner-page">

      <Navbar />

      <section className="form-page">

        <div className="form-container">

          <p className="small-heading">
            MAKE A DIFFERENCE
          </p>

          <h1>
            Donate <span>Today</span>
          </h1>

          <p className="form-description">
            Your contribution can help provide nutritious meals
            to families who need them.
          </p>

          <form onSubmit={handleSubmit}>

            <label>
              Your Name
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                required
              />
            </label>

            <label>
              Email
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
              />
            </label>

            <label>
              Donation Amount
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="Enter amount"
                min="1"
                required
              />
            </label>

            <button
              type="submit"
              className="primary-button form-button"
            >
              Continue Donation
            </button>

          </form>

          <Link to="/home" className="back-link">
            ← Back to Home
          </Link>

        </div>

      </section>

    </div>
  )
}

export default Donate
