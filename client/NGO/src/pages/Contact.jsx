import { useState } from 'react'
import Navbar from '../components/Navbar'
import { createContact } from '../api/contactAPI'
const Contact = () => {

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
        await createContact(formData)

    alert('Your message has been submitted!')

    setFormData({
        name: '',
        email: '',
        message: '',
    })
  } catch (error) {
    console.error(error)
    alert('Something went wrong!')
  }
}

  return (
    <div className="inner-page">

      <Navbar />

      <section className="form-page">

        <div className="form-container">

          <p className="small-heading">
            GET IN TOUCH
          </p>

          <h1>
            Contact <span>Us</span>
          </h1>

          <p className="form-description">
            Have a question, want to volunteer, or want to
            organize a food drive? Contact us.
          </p>

          <form onSubmit={handleSubmit}>

            <label>
              Name
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your name"
                required
              />
            </label>

            <label>
              Email
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Your email"
                required
              />
            </label>

            <label>
              Message
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Write your message..."
                rows="5"
                required
              />
            </label>

            <button
              type="submit"
              className="primary-button form-button"
            >
              Send Message
            </button>

          </form>

        </div>

      </section>

    </div>
  )
}

export default Contact
