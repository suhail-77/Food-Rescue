import axios from 'axios'

const baseURL = import.meta.env?.VITE_API_BASE_URL || 'http://localhost:5000'

export const allowedDomains = [
  new URL(baseURL).origin,
  'http://localhost:5000',
  'https://jsonplaceholder.typicode.com',
]

const api = axios.create({ baseURL })

api.interceptors.request.use((config) => {
  const url = new URL(config.url, config.baseURL)
  if (!allowedDomains.includes(url.origin)) {
    return Promise.reject(new Error(`Blocked domain: ${url.origin}`))
  }
  return config
})

api.interceptors.response.use(
  (res) => res,
  (err) => {
    console.error('[API Error]', err.response?.data?.message || err.message)
    return Promise.reject(err)
  }
)

export default api
