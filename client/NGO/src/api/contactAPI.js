import axios from 'axios'

export const createContact = async (data) => {
    const response = await axios.post(
        'http://localhost:4000/api/contact',
    data
    )
    return response.data
}