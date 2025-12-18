import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Items API
export const getItems = async () => {
  const response = await api.get('/api/items')
  return response.data
}

export const getItem = async (id) => {
  const response = await api.get(`/api/items/${id}`)
  return response.data
}

export const createItem = async (itemData) => {
  const response = await api.post('/api/items', itemData)
  return response.data
}

export const updateItem = async (id, itemData) => {
  const response = await api.put(`/api/items/${id}`, itemData)
  return response.data
}

export const deleteItem = async (id) => {
  await api.delete(`/api/items/${id}`)
}

export default api

