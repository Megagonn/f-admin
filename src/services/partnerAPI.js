import axios from 'axios'

const BASE_URL = 'https://9jadelivery.com/femaletechMobile/public/api/'

// Create axios instance with base configuration
const apiClient = axios.create({
    baseURL: BASE_URL,
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json',
    }
})

// Request interceptor
apiClient.interceptors.request.use(
    (config) => {
        // Add auth token if available
        const token = localStorage.getItem('authToken')
        if (token) {
            config.headers.Authorization = `Bearer ${token}`
        }
        return config
    },
    (error) => Promise.reject(error)
)

// Response interceptor
apiClient.interceptors.response.use(
    (response) => response,
    (error) => {
        // Handle common errors
        if (error.response?.status === 401) {
            // Handle unauthorized
            localStorage.removeItem('authToken')
            window.location.href = '/login'
        }
        return Promise.reject(error)
    }
)

// Partner API methods
export const partnerAPI = {
    getAll: () => apiClient.get('getAdvertisement'),

    create: (data) => apiClient.post('createAdvertisement', {
        offerTitle: data.offerTitle,
        amount: data.amount,
        offerDescription: data.offerDescription,
        duration: data.duration,
        callToAction: data.callToAction,
        destinationUrl: data.destinationUrl,
        currency: data.currency || '£'
    }),

    updateStatus: (id, status) => apiClient.post('updateAdvertisement', {
        id,
        status
    }),

    delete: (id) => apiClient.delete(`deleteAdvertisement/${id}`),

    getById: (id) => apiClient.get(`getAdvertisement/${id}`)
}

export default apiClient
