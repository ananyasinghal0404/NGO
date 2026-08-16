import axios from 'axios'

export const createDonation = async (data) => {
  const response = await axios.post(
    'http://localhost:4000/api/donations',
    data
  )

  return response.data
}