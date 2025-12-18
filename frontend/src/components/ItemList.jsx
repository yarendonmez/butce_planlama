import './ItemList.css'

function ItemList({ items, onDelete }) {
  if (!items || items.length === 0) {
    return (
      <div className="empty-state">
        <p>Henüz item yok. Yukarıdaki formu kullanarak yeni item ekleyebilirsiniz.</p>
      </div>
    )
  }

  return (
    <div className="items-grid">
      {items.map((item) => (
        <div key={item.id} className="item-card">
          <div className="item-header">
            <h3>{item.title}</h3>
            {item.category && (
              <span className="item-category">{item.category}</span>
            )}
          </div>
          
          {item.description && (
            <p className="item-description">{item.description}</p>
          )}
          
          <div className="item-footer">
            <span className="item-price">₺{item.price.toFixed(2)}</span>
            <div className="item-actions">
              <span className={`status-badge ${item.is_active ? 'active' : 'inactive'}`}>
                {item.is_active ? 'Aktif' : 'Pasif'}
              </span>
              <button 
                className="btn-delete" 
                onClick={() => onDelete(item.id)}
                title="Sil"
              >
                🗑️
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

export default ItemList

