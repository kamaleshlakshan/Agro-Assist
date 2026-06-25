# Agro Assist - Complete Setup Guide

## 🌾 Welcome to Agro Assist!

A production-ready agricultural management system for farmers with AI-powered plant disease detection.

## 📋 Project Overview

**Agro Assist** is a full-stack web application that helps farmers manage their crops, set reminders, and detect plant diseases using AI.

### Tech Stack
- **Frontend**: React.js with React Router
- **Backend**: Node.js + Express.js  
- **Database**: MongoDB
- **AI Service**: Python FastAPI + TensorFlow
- **Authentication**: JWT
- **File Upload**: Multer

---

## 🚀 Quick Start (5 Steps)

### Step 1: Install MongoDB

#### Windows - Using MongoDB Community Edition
1. Download from: https://www.mongodb.com/try/download/community
2. Run installer and follow setup wizard
3. MongoDB will start automatically
4. Verify: Open PowerShell and run: `mongod --version`

#### Mac - Using Homebrew
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

#### Linux - Using apt
```bash
sudo apt install -y mongodb
sudo systemctl start mongodb
```

#### Alternative: Use MongoDB Atlas (Cloud)
1. Go to https://www.mongodb.com/cloud/atlas
2. Create free account
3. Create a cluster
4. Get connection string
5. Update `MONGODB_URI` in backend/.env

---

### Step 2: Install Node.js Dependencies

Open PowerShell and run:

```bash
# Navigate to backend
cd "C:\Users\KAMALESH SANJAY\OneDrive\Desktop\AGROASSIST\backend"
npm install

# Navigate to frontend
cd "C:\Users\KAMALESH SANJAY\OneDrive\Desktop\AGROASSIST\frontend"
npm install
```

---

### Step 3: Install Python & AI Service

```bash
# Install Python 3.8+ from https://www.python.org/downloads/

# Navigate to AI service
cd "C:\Users\KAMALESH SANJAY\OneDrive\Desktop\AGROASSIST\ai"

# Create virtual environment
python -m venv venv

# Activate virtual environment (Windows)
venv\Scripts\activate

# OR activate (Mac/Linux)
source venv/bin/activate

# Install Python dependencies
pip install -r requirements.txt
```

---

### Step 4: Configure Environment Variables

Edit `backend/.env`:
```env
MONGODB_URI=mongodb://localhost:27017/agroassist
PORT=5000
NODE_ENV=development
JWT_SECRET=your_jwt_secret_key_change_this_in_production
JWT_EXPIRE=7d
AI_SERVICE_URL=http://localhost:8000
MAX_FILE_SIZE=5242880
```

---

### Step 5: Start All Services

You need 3 terminals open:

#### Terminal 1: Start Backend (API)
```bash
cd "C:\Users\KAMALESH SANJAY\OneDrive\Desktop\AGROASSIST\backend"
npm run dev
# Should see: Server running on port 5000
```

#### Terminal 2: Start AI Service
```bash
cd "C:\Users\KAMALESH SANJAY\OneDrive\Desktop\AGROASSIST\ai"
venv\Scripts\activate  # Activate virtual environment
uvicorn main:app --reload --host 0.0.0.0 --port 8000
# Should see: Application startup complete
```

#### Terminal 3: Start Frontend
```bash
cd "C:\Users\KAMALESH SANJAY\OneDrive\Desktop\AGROASSIST\frontend"
npm start
# Should open http://localhost:3000 automatically
```

---

## 🧪 Test the Application

### 1. Register a New Account
1. Go to http://localhost:3000/register
2. Enter: Name, Email, Password (min 6 chars)
3. Click Register
4. You'll be redirected to Dashboard

### 2. Test Crop Management
1. Go to "Crops" page
2. Click "+ Add New Crop"
3. Enter crop details:
   - Crop Name: Tomato
   - Area: 1000
   - Planting Date: Select a date
   - Notes: Any notes
4. Click "Add Crop"
5. Test Edit and Delete

### 3. Test Reminders
1. Go to "Reminders" page
2. Click "+ Add Reminder"
3. Enter:
   - Crop Name: Your crop name
   - Type: Irrigation
   - Date: Future date
   - Notes: Water the plants
4. Click "Create Reminder"

### 4. Test AI Plant Disease Detection
1. Go to "AI Scanner" page
2. Click "Select Image" or drag and drop
3. Choose a plant image (JPG, PNG, etc.)
4. Optionally select a crop to associate
5. Click "Analyze Image"
6. View disease prediction results

### 5. Test Dashboard
1. Go to "Dashboard"
2. View crop statistics
3. View upcoming reminders
4. See farm overview

---

## 📁 Project Structure Overview

```
AGROASSIST/
├── backend/                    # Node.js API
│   ├── config/db.js           # Database connection
│   ├── models/                # MongoDB schemas
│   │   ├── User.js
│   │   ├── Crop.js
│   │   └── Reminder.js
│   ├── controllers/           # Business logic
│   │   ├── authController.js
│   │   ├── cropController.js
│   │   ├── reminderController.js
│   │   └── aiController.js
│   ├── routes/                # API endpoints
│   │   ├── auth.js
│   │   ├── crops.js
│   │   ├── reminders.js
│   │   └── ai.js
│   ├── middleware/            # Custom middleware
│   │   ├── auth.js           # JWT verification
│   │   └── multer.js         # File uploads
│   ├── uploads/              # Uploaded images
│   ├── .env                  # Configuration
│   ├── server.js             # Main app
│   └── package.json
│
├── frontend/                  # React.js UI
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── pages/            # Page components
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   ├── Dashboard.js
│   │   │   ├── CropManager.js
│   │   │   ├── Reminders.js
│   │   │   └── AIScanner.js
│   │   ├── components/       # Reusable components
│   │   │   ├── Navbar.js
│   │   │   └── ProtectedRoute.js
│   │   ├── services/
│   │   │   └── api.js        # API client
│   │   ├── context/
│   │   │   └── AuthContext.js # State management
│   │   ├── styles/           # CSS files
│   │   │   ├── global.css
│   │   │   ├── navbar.css
│   │   │   ├── auth.css
│   │   │   ├── dashboard.css
│   │   │   ├── cropManager.css
│   │   │   ├── reminders.css
│   │   │   └── aiScanner.css
│   │   ├── App.js            # Main component
│   │   └── index.js          # Entry point
│   └── package.json
│
└── ai/                        # Python FastAPI Service
    ├── main.py               # FastAPI app
    ├── model/               # AI Models
    │   └── plant_model.h5   # TensorFlow model
    ├── requirements.txt     # Python dependencies
    └── README.md
```

---

## 🔐 Security Notes

### JWT Token Management
- Tokens are stored in localStorage
- Tokens expire after 7 days
- Tokens are automatically sent in all API requests
- On 401 error, user is redirected to login

### Password Security
- Passwords are hashed with bcrypt (10 rounds)
- Passwords are never sent in responses
- Minimum 6 characters enforced

### File Upload Security
- Only images allowed (JPEG, PNG, GIF, JPG)
- File size limited to 5MB
- Files renamed with timestamp to prevent conflicts
- Files served statically only

---

## 🐛 Troubleshooting

### Issue: "Cannot find module 'mongoose'"
**Solution**: Run `npm install` in backend directory
```bash
cd backend
npm install
```

### Issue: "MongoDB connection failed"
**Solution**: Ensure MongoDB is running
```bash
# Windows
mongod

# Mac
brew services start mongodb-community

# Linux
sudo systemctl start mongodb
```

### Issue: "Port 5000 already in use"
**Solution**: Change PORT in .env or kill the process using port 5000
```bash
# Windows PowerShell (Admin)
netstat -aob | findstr :5000
taskkill /PID <PID> /F

# Linux/Mac
lsof -i :5000
kill -9 <PID>
```

### Issue: "Port 8000 already in use"
**Solution**: Change port in AI service startup
```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8001
# Then update AI_SERVICE_URL in backend/.env to http://localhost:8001
```

### Issue: "CORS error when uploading image"
**Solution**: Ensure backend is running with CORS enabled (already configured)

### Issue: "Image upload fails"
**Solution**: 
1. Ensure backend/uploads directory exists
2. Check file size (max 5MB)
3. Check file format (JPG, PNG, GIF)

### Issue: "React app won't load"
**Solution**: 
1. Check if frontend is running on port 3000
2. Clear browser cache: Ctrl+Shift+Delete
3. Check console for errors: F12 → Console tab

---

## 📚 API Documentation

### Authentication Endpoints
```
POST /api/auth/register
POST /api/auth/login
GET /api/auth/me
POST /api/auth/logout
```

### Crop Endpoints
```
POST /api/crops
GET /api/crops
GET /api/crops/summary
GET /api/crops/:id
PUT /api/crops/:id
DELETE /api/crops/:id
```

### Reminder Endpoints
```
POST /api/reminders
GET /api/reminders
GET /api/reminders/upcoming
PUT /api/reminders/:id
DELETE /api/reminders/:id
PATCH /api/reminders/:id/complete
```

### AI Endpoints
```
POST /api/ai/analyze (multipart/form-data with image)
GET /api/ai/history
```

---

## 🎨 Features Overview

### 1. User Authentication ✅
- Register with email/password
- Login with credentials
- JWT token-based auth
- Protected routes
- Logout

### 2. Crop Management ✅
- Add/Edit/Delete crops
- View crop list with status
- Track crop area and planting date
- See disease status

### 3. Reminder System ✅
- Create reminders for irrigation, fertilizer, pesticide
- Set due dates
- Mark as complete
- View upcoming reminders
- Filter by status

### 4. AI Disease Detection ✅
- Upload plant images
- Get disease predictions
- View confidence levels
- Get treatment recommendations
- Associate with crops
- View analysis history

### 5. Dashboard ✅
- User profile
- Crop statistics
- Farm area total
- Upcoming reminders overview

---

## 🚀 Production Deployment

### Backend (Heroku)
```bash
# Create Heroku app
heroku create your-app-name

# Set environment variables
heroku config:set JWT_SECRET=your_secret
heroku config:set MONGODB_URI=your_mongodb_uri

# Deploy
git push heroku main
```

### Frontend (Vercel)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Environment Variables for Production
```env
NODE_ENV=production
JWT_SECRET=<random-string-32-chars>
MONGODB_URI=<mongodb-atlas-uri>
AI_SERVICE_URL=<production-ai-service-url>
```

---

## 📞 Support & Troubleshooting

### Common Issues Resolution

| Issue | Solution |
|-------|----------|
| Models not syncing | Restart backend server |
| Images not uploading | Check file size and format |
| Can't login | Verify credentials, reset password |
| AI service down | Check if FastAPI is running |
| Slow performance | Check MongoDB indexes |

### Performance Tips
1. Use MongoDB Atlas for production
2. Add caching layer (Redis)
3. Implement pagination
4. Compress API responses
5. Use CDN for static assets

---

## 📝 Development Guidelines

### Code Style
- Use ES6+ syntax
- Add comments for complex logic
- Use meaningful variable names
- Follow MVC pattern

### Testing
```bash
# Backend tests
npm test

# Frontend tests
npm test
```

### Building for Production
```bash
# Backend (already production-ready)
npm start

# Frontend
npm run build
# Creates optimized build in frontend/build/
```

---

## 🎓 Learning Resources

- **React**: https://react.dev
- **Express.js**: https://expressjs.com
- **MongoDB**: https://docs.mongodb.com
- **JWT**: https://jwt.io
- **FastAPI**: https://fastapi.tiangolo.com
- **TensorFlow**: https://www.tensorflow.org

---

## 📄 License

This project is free to use and modify for educational and commercial purposes.

---

## ✨ Next Steps

1. **Customize branding**: Update logo, colors, company name
2. **Add email notifications**: Use Nodemailer to send reminder emails
3. **Implement analytics**: Track user engagement and crop trends
4. **Mobile app**: Build React Native app for iOS/Android
5. **Weather integration**: Add real-time weather data
6. **Community features**: Add forums and farmer connections

---

## 🎉 Congratulations!

You now have a fully functional agricultural management system with AI capabilities!

For support or questions, refer to individual README files in each directory.

Happy farming! 🌾
