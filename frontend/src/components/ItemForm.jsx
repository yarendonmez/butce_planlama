import { useState } from 'react'
import './ItemForm.css'

function ItemForm({ onSubmit }) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    price: 0,
    is_active: true
  })
  const [submitting, setSubmitting] = useState(false)

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : type === 'number' ? parseFloat(value) : value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    
    try {
      const success = await onSubmit(formData)
      if (success) {
        // Form başarılı ise temizle
        setFormData({
          title: '',
          description: '',
          category: '',
          price: 0,
          is_active: true
        })
      }
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="item-form">
      <div className="form-row">
        <div className="form-group">
          <label htmlFor="title">Başlık *</label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
            placeholder="Item başlığı"
          />
        </div>

        <div className="form-group">
          <label htmlFor="category">Kategori</label>
          <input
            type="text"
            id="category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            placeholder="Örn: Teknoloji, Eğitim"
          />
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="description">Açıklama</label>
        <textarea
          id="description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Item açıklaması"
          rows="3"
        />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="price">Fiyat (₺)</label>
          <input
            type="number"
            id="price"
            name="price"
            value={formData.price}
            onChange={handleChange}
            min="0"
            step="0.01"
          />
        </div>

        <div className="form-group checkbox-group">
          <label>
            <input
              type="checkbox"
              name="is_active"
              checked={formData.is_active}
              onChange={handleChange}
            />
            <span>Aktif</span>
          </label>
        </div>
      </div>

      <button type="submit" className="btn-submit" disabled={submitting}>
        {submitting ? 'Ekleniyor...' : '➕ Item Ekle'}
      </button>
    </form>
  )
}

export default ItemForm

