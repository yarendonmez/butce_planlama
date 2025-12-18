# 💰 Bütçe Planlama Uygulaması

Docker tabanlı full-stack web uygulaması - FastAPI (Backend) + React (Frontend) + SQLite (Database)

## 📋 İçindekiler

- [Proje Yapısı](#-proje-yapısı)
- [Teknolojiler](#-teknolojiler)
- [Hızlı Başlangıç](#-hızlı-başlangıç)
- [Development Ortamı](#-development-ortamı)
- [Production Ortamı](#-production-ortamı)
- [API Dokümantasyonu](#-api-dokümantasyonu)

## 📁 Proje Yapısı

```
upschool_ai/
├── backend/                    # FastAPI Backend
│   ├── app/
│   │   ├── __init__.py
│   │   ├── main.py            # Ana uygulama
│   │   ├── models.py          # Database modelleri
│   │   ├── schemas.py         # Pydantic schemas
│   │   ├── crud.py            # CRUD işlemleri
│   │   └── database.py        # Database konfigürasyonu
│   ├── Dockerfile.dev         # Development Dockerfile
│   ├── Dockerfile.prod        # Production Dockerfile
│   └── requirements.txt       # Python bağımlılıkları
├── frontend/                   # React Frontend
│   ├── src/
│   │   ├── components/        # React bileşenleri
│   │   ├── services/          # API servisleri
│   │   ├── App.jsx           # Ana uygulama
│   │   └── main.jsx          # Entry point
│   ├── Dockerfile.dev         # Development Dockerfile
│   ├── Dockerfile.prod        # Production Dockerfile
│   ├── package.json
│   └── vite.config.js
├── data/                       # SQLite database dosyaları
├── docker-compose.yml          # Development compose
├── docker-compose.prod.yml     # Production compose
├── env.example                 # Development env örneği
├── env.production.example      # Production env örneği
└── README.md                   # Bu dosya
```

## 🛠 Teknolojiler

### Backend
- **FastAPI** - Modern, hızlı web framework
- **SQLAlchemy** - ORM
- **SQLite** - Veritabanı
- **Pydantic** - Data validation
- **Uvicorn** - ASGI server

### Frontend
- **React 18** - UI library
- **Vite** - Build tool
- **Axios** - HTTP client
- **CSS3** - Styling

### DevOps
- **Docker** - Containerization
- **Docker Compose** - Multi-container orchestration

## 🚀 Hızlı Başlangıç

### Ön Gereksinimler

- Docker & Docker Compose
- Git

### 1. Projeyi Klonlayın

```bash
git clone <repository-url>
cd upschool_ai
```

### 2. Environment Dosyasını Oluşturun

```bash
# Windows (PowerShell)
Copy-Item env.example .env

# Linux/Mac
cp env.example .env
```

### 3. Docker ile Başlatın

```bash
# Development ortamı
docker-compose up --build

# Arka planda çalıştırma
docker-compose up -d --build
```

### 4. Uygulamaya Erişin

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8000
- **API Docs**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc

## 💻 Development Ortamı

### Başlatma

```bash
docker-compose up --build
```

### Durdurma

```bash
docker-compose down
```

### Logları İzleme

```bash
# Tüm servislerin logları
docker-compose logs -f

# Sadece backend
docker-compose logs -f backend

# Sadece frontend
docker-compose logs -f frontend
```

### Container'a Bağlanma

```bash
# Backend container
docker exec -it upschool_backend_dev bash

# Frontend container
docker exec -it upschool_frontend_dev sh
```

### Hot Reload

Her iki servis de hot reload destekler:
- Backend: Dosya değişikliklerinde otomatik yeniden başlar
- Frontend: Vite HMR ile anında güncellenir

## 🏭 Production Ortamı

### 1. Production Environment Dosyası

```bash
# Windows (PowerShell)
Copy-Item env.production.example .env.production

# Linux/Mac
cp env.production.example .env.production
```

**ÖNEMLİ**: `.env.production` dosyasındaki güvenlik ayarlarını mutlaka değiştirin!

### 2. Production Ortamını Başlatın

```bash
docker-compose -f docker-compose.prod.yml up -d --build
```

### 3. Production Durumu

```bash
# Container durumları
docker-compose -f docker-compose.prod.yml ps

# Loglar
docker-compose -f docker-compose.prod.yml logs -f
```

### 4. Production Ortamını Durdurma

```bash
docker-compose -f docker-compose.prod.yml down
```

## 📚 API Dokümantasyonu

### Otomatik Swagger UI

http://localhost:8000/docs adresinden interaktif API dokümantasyonuna erişebilirsiniz.

### Endpoint'ler

#### Health Check
```bash
GET /health
```

#### Items

- `GET /api/items` - Tüm items'ları listele
- `GET /api/items/{id}` - Belirli bir item'ı getir
- `POST /api/items` - Yeni item oluştur
- `PUT /api/items/{id}` - Item'ı güncelle
- `DELETE /api/items/{id}` - Item'ı sil

### Örnek API Çağrıları

```bash
# Health check
curl http://localhost:8000/health

# Items listesi
curl http://localhost:8000/api/items

# Yeni item oluştur
curl -X POST http://localhost:8000/api/items \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Test Item",
    "description": "Test açıklaması",
    "category": "Test",
    "price": 99.99,
    "is_active": true
  }'
```

## 🔧 Geliştirme

### Backend Geliştirme

Backend kodu `backend/app/` dizininde bulunur. Değişiklikler otomatik olarak yansır.

### Frontend Geliştirme

Frontend kodu `frontend/src/` dizininde bulunur. Vite HMR sayesinde değişiklikler anında görülür.

### Database

SQLite veritabanı `data/upschool_ai.db` dosyasında saklanır. Development ortamında bu dosya otomatik oluşturulur.

## 🐛 Sorun Giderme

### Port Çakışması

Portlar kullanımdaysa `.env` dosyasından değiştirebilirsiniz:

```env
BACKEND_PORT=8001
FRONTEND_PORT=3001
```

### Container'ları Yeniden Başlatma

```bash
docker-compose down -v
docker-compose up --build
```

### Database Sıfırlama

```bash
# Development
rm -f data/upschool_ai.db
docker-compose restart backend
```

## 📝 Notlar

- Development ortamında hot reload aktiftir
- Production ortamında optimized build kullanılır
- SQLite veritabanı dosyaları `data/` dizininde saklanır
- Environment dosyaları (.env) Git'e commit edilmemelidir

## 🔐 Güvenlik

Production ortamında:
1. `SECRET_KEY`'i mutlaka değiştirin
2. `CORS_ORIGINS`'i kendi domain'lerinize ayarlayın
3. HTTPS kullanın
4. Database backup'larını düzenli alın

## 📄 Lisans

Bütçe Planlama Uygulaması - Upschool AI eğitimi için geliştirilmiştir.

---

**Proje**: Bütçe Planlama Uygulaması  
**Versiyon**: 1.0.0  
**Tarih**: 2025

