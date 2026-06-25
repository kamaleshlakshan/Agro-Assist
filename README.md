# 🌾 Agro Assist - Agricultural Management System

A production-ready full-stack web application for farmers to manage crops, set reminders, and detect plant diseases using AI.

![Agro Assist](https://img.shields.io/badge/Status-Production%20Ready-brightgreen)
![Tech Stack](https://img.shields.io/badge/Stack-MERN%2BPython-blue)

## ✨ Features

- 🔐 **User Authentication** - Secure registration and login with JWT
- 🌾 **Crop Management** - Create, read, update, delete crop records
- 📅 **Smart Reminders** - Irrigation, fertilizer, and pesticide reminders
- 🤖 **AI Disease Detection** - Plant disease detection with TensorFlow
- 📊 **Dashboard** - Farm overview and statistics
- 📱 **Responsive Design** - Works on desktop, tablet, and mobile
- ⚡ **Real-time Notifications** - Toast notifications for user actions

## 🚀 Quick Start

### Prerequisite Setup (5 minutes)
```bash
# 1. Install MongoDB (https://docs.mongodb.com/manual/installation/)
# 2. Install Python 3.8+ (https://www.python.org/downloads/)
# 3. Install Node.js v14+ (https://nodejs.org/)
```

### Installation (10 minutes)

#### Backend Setup
```bash
cd backend
npm install
# Update .env with your configuration
npm run dev  # Runs on port 5000
```

#### AI Service Setup
```bash
cd ai
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

#### Frontend Setup
```bash
cd frontend
npm install
npm start  # Opens http://localhost:3000
```

## 📖 Complete Documentation

- **[Setup Guide](./SETUP.md)** - Detailed setup instructions with troubleshooting
- **[Backend Documentation](./backend/README.md)** - API documentation and architecture
- **[Frontend Documentation](./frontend/README.md)** - React structure and component guide
- **[AI Service Documentation](./ai/README.md)** - TensorFlow model integration

## 🏗️ Project Structure

```
AGROASSIST/
├── backend/                 # Node.js + Express API
│   ├── config/             # Database configuration
│   ├── models/             # MongoDB schemas
│   ├── controllers/        # Business logic
│   ├── routes/             # API endpoints
│   ├── middleware/         # Auth & file upload
│   ├── uploads/            # Uploaded images
│   └── server.js           # Main server
│
├── frontend/               # React.js application
│   ├── public/            # Static files
│   ├── src/
│   │   ├── pages/         # Page components
│   │   ├── components/    # Reusable components
│   │   ├── services/      # API client
│   │   ├── context/       # State management
│   │   ├── styles/        # CSS files
│   │   └── App.js        # Root component
│   └── package.json
│
├── ai/                    # Python FastAPI service
│   ├── main.py           # FastAPI application
│   ├── model/            # TensorFlow models
│   ├── requirements.txt   # Python dependencies
│   └── README.md
│
└── SETUP.md              # Complete setup guide
```

## 🔑 Key Technologies

### Frontend
- **React.js** - UI library
- **React Router** - Client routing
- **Axios** - HTTP client
- **React Toastify** - Notifications
- **CSS3** - Styling

### Backend
- **Node.js** - Runtime
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **Bcrypt** - Password hashing
- **Multer** - File uploads

### AI Service
- **Python** - Programming language
- **FastAPI** - Framework
- **TensorFlow** - ML library
- **Pillow** - Image processing

## 🔌 API Endpoints

### Authentication
```
POST   /api/auth/register      Register new user
POST   /api/auth/login         Login user
GET    /api/auth/me            Get current user
POST   /api/auth/logout        Logout user
```

### Crops
```
POST   /api/crops              Create crop
GET    /api/crops              Get all crops
GET    /api/crops/summary      Get statistics
GET    /api/crops/:id          Get single crop
PUT    /api/crops/:id          Update crop
DELETE /api/crops/:id          Delete crop
```

### Reminders
```
POST   /api/reminders                    Create reminder
GET    /api/reminders                    Get all reminders
GET    /api/reminders/upcoming           Get upcoming
PUT    /api/reminders/:id                Update
DELETE /api/reminders/:id                Delete
PATCH  /api/reminders/:id/complete       Mark complete
```

### AI Analysis
```
POST   /api/ai/analyze         Analyze plant image
GET    /api/ai/history         Get analysis history
```

## 🧪 Test Credentials

After registration, use any email/password combination you created during setup.

### Demo User (Create yourself)
```
Email: farmer@example.com
Password: password123
```

## 🔐 Security Features

- ✅ Password hashing with bcrypt (10 rounds)
- ✅ JWT token-based authentication
- ✅ User data isolation
- ✅ CORS enabled
- ✅ File upload validation
- ✅ Input validation on all endpoints
- ✅ Protected API routes

## 📱 Pages & Features

### Authentication Pages
- Register page with validation
- Login page with error handling
- Auto-logout on token expiration

### Main Application
- **Dashboard** - Farm overview, statistics, upcoming reminders
- **Crop Manager** - Full CRUD for crop records
- **Reminders** - Create and manage reminders
- **AI Scanner** - Upload images for disease detection

## 🎨 UI/UX Highlights

- Clean, modern design with green theme
- Responsive grid layouts
- Smooth animations and transitions
- Toast notifications for feedback
- Loading spinners for async operations
- Form validation with helpful error messages
- Mobile-friendly navigation

## 🚀 Deployment Guide

### Heroku (Backend)
```bash
heroku create your-app-name
git push heroku main
```

### Vercel (Frontend)
```bash
npm i -g vercel
vercel
```

### MongoDB Atlas
- Create free cloud database at https://www.mongodb.com/cloud/atlas
- Get connection string
- Update MONGODB_URI in backend/.env

## 📊 Database Schema

### User Collection
- name (String)
- email (String, unique)
- password (String, hashed)
- createdAt, updatedAt (Date)

### Crop Collection
- cropName (String)
- area (Number)
- plantingDate (Date)
- notes (String)
- userId (ObjectId)
- imageUrl (String)
- diseaseStatus (healthy, diseased, unknown)

### Reminder Collection
- cropName (String)
- reminderType (irrigation, fertilizer, pesticide, other)
- date (Date)
- notes (String)
- userId (ObjectId)
- completed (Boolean)

## 🐛 Troubleshooting

### Backend Won't Start
```bash
# Check port 5000 is free
# Check MongoDB is running
# Verify .env file
```

### Frontend Won't Load
```bash
# Clear browser cache
# Check port 3000 is free
# Check backend is running
```

### Image Upload Fails
```bash
# Check file size (max 5MB)
# Check file format (JPG, PNG, GIF)
# Verify uploads directory exists
```

### AI Service Error
```bash
# Ensure Python service runs on port 8000
# Check FastAPI is installed correctly
# Verify requirements.txt dependencies
```

See [SETUP.md](./SETUP.md) for more troubleshooting.

## 🎓 Learning & Contribution

This project is great for learning:
- Full-stack web development
- REST API design
- Authentication & security
- Database design
- File uploads
- AI/ML integration

## 📈 Performance Optimization

- Database indexing on frequently queried fields
- Lazy loading of components
- Image optimization
- API response compression
- LocalStorage for user data caching

## 🔮 Future Enhancements

- [ ] Real-time notifications with WebSockets
- [ ] Weather API integration
- [ ] Crop yield predictions
- [ ] Mobile app with React Native
- [ ] SMS/Email reminders
- [ ] Advanced analytics dashboard
- [ ] Farmer community forum
- [ ] IoT sensor integration
- [ ] Multi-language support
- [ ] Dark mode theme

## 📄 License

Open source and available for educational and commercial use.

## 🤝 Support

For issues or questions:
1. Check [SETUP.md](./SETUP.md) troubleshooting section
2. Review individual README files in each directory
3. Check browser console (F12) for errors
4. Verify all required services are running

## 👨‍💻 Development

### Running Development Mode
```bash
# Terminal 1: Backend
cd backend && npm run dev

# Terminal 2: AI Service  
cd ai && python -m venv venv && source venv/bin/activate && uvicorn main:app --reload

# Terminal 3: Frontend
cd frontend && npm start
```

### Building for Production
```bash
# Backend (no build needed)
# Frontend
npm run build
```

## 📞 Getting Help

Each major component has its own README:
- [Backend Help](./backend/README.md)
- [Frontend Help](./frontend/README.md)
- [AI Service Help](./ai/README.md)
- [Full Setup Guide](./SETUP.md)

---

## 🎉 Success!

Congratulations on setting up Agro Assist! 

Start managing your farm with our intelligent agricultural system. Happy farming! 🌾

**Created with ❤️ for Farmers**
