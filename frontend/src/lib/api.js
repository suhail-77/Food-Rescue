import axios from 'axios'

export const allowedDomains = [
  'http://localhost:5000',
  'https://jsonplaceholder.typicode.com',
]

const api = axios.create({
  baseURL: 'http://localhost:5000',
})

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
    console.error('[API Error]', err.message)
    return Promise.reject(err)
  }
)

export default api
