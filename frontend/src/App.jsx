import { useState, useEffect } from 'react'
import './App.css'
import ItemList from './components/ItemList'
import ItemForm from './components/ItemForm'
import { getItems, createItem, deleteItem } from './services/api'

function App() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [apiStatus, setApiStatus] = useState(null)

  useEffect(() => {
    checkApiHealth()
    fetchItems()
  }, [])

  const checkApiHealth = async () => {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/health`)
      const data = await response.json()
      setApiStatus(data)
    } catch (err) {
      console.error('API health check failed:', err)
      setApiStatus({ status: 'unhealthy' })
    }
  }

  const fetchItems = async () => {
    try {
      setLoading(true)
      const data = await getItems()
      setItems(data)
      setError(null)
    } catch (err) {
      setError('Items yüklenirken hata oluştu: ' + err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleCreateItem = async (itemData) => {
    try {
      const newItem = await createItem(itemData)
      setItems([...items, newItem])
      return true
    } catch (err) {
      setError('Item oluşturulurken hata oluştu: ' + err.message)
      return false
    }
  }

  const handleDeleteItem = async (itemId) => {
    try {
      await deleteItem(itemId)
      setItems(items.filter(item => item.id !== itemId))
    } catch (err) {
      setError('Item silinirken hata oluştu: ' + err.message)
    }
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>💰 Bütçe Planlama Dashboard</h1>
        <div className="api-status">
          API Durumu: 
          <span className={`status-badge ${apiStatus?.status === 'healthy' ? 'healthy' : 'unhealthy'}`}>
            {apiStatus?.status || 'checking...'}
          </span>
          {apiStatus?.environment && (
            <span className="env-badge">{apiStatus.environment}</span>
          )}
        </div>
      </header>

      <main className="app-main">
        <div className="container">
          <div className="section">
            <h2>➕ Yeni Item Ekle</h2>
            <ItemForm onSubmit={handleCreateItem} />
          </div>

          <div className="section">
            <h2>📋 Items Listesi</h2>
            {error && <div className="error-message">{error}</div>}
            {loading ? (
              <div className="loading">Yükleniyor...</div>
            ) : (
              <ItemList items={items} onDelete={handleDeleteItem} />
            )}
          </div>
        </div>
      </main>

      <footer className="app-footer">
        <p>Bütçe Planlama Uygulaması - FastAPI + React + Docker</p>
      </footer>
    </div>
  )
}

export default App

