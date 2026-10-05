import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000/api'

const api = axios.create({
  baseURL: API_BASE_URL,
})

export const getHome = () => api.get('/home/')
export const getAbout = () => api.get('/about/')
export const getServices = () => api.get('/services/')
export const getContactPage = () => api.get('/contact/')
export const submitContact = (payload) => api.post('/contact/', payload)

export default api
