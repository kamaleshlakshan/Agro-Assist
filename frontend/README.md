# Agro Assist - Frontend

## Project Overview

Frontend application for Agro Assist - Agricultural Management System built with React.js

## Features

- User Authentication (Login/Register)
- Dashboard with crop statistics
- Crop Management (Create, Read, Update, Delete)
- Reminder System (Irrigation, Fertilizer, Pesticide)
- AI Plant Disease Detection using image upload
- Responsive Design
- Real-time notifications with toast messages

## Project Structure

```
frontend/
├── public/
│   └── index.html
├── src/
│   ├── pages/
│   │   ├── Login.js
│   │   ├── Register.js
│   │   ├── Dashboard.js
│   │   ├── CropManager.js
│   │   ├── Reminders.js
│   │   └── AIScanner.js
│   ├── components/
│   │   ├── Navbar.js
│   │   └── ProtectedRoute.js
│   ├── services/
│   │   └── api.js
│   ├── context/
│   │   └── AuthContext.js
│   ├── styles/
│   │   ├── global.css
│   │   ├── navbar.css
│   │   ├── auth.css
│   │   ├── dashboard.css
│   │   ├── cropManager.css
│   │   ├── reminders.css
│   │   └── aiScanner.css
│   ├── App.js
│   └── index.js
└── package.json
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- Backend API running on `http://localhost:5000`
- AI Service running on `http://localhost:8000`

### Steps

1. **Navigate to frontend directory**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm start
   ```

   The application will open at `http://localhost:3000`

## Technologies Used

- **React.js** - UI framework
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **React Context API** - State management
- **React Toastify** - Notifications
- **CSS3** - Styling

## Features Breakdown

### 1. Authentication
- Register new user account
- Login with email and password
- JWT token management
- Protected routes
- Logout functionality

### 2. Dashboard
- Display user information
- Show crop statistics (total, healthy, diseased)
- Display total farm area
- Show upcoming reminders (next 7 days)
- Quick overview of farm status

### 3. Crop Management
- Add new crops with details
- View all user crops
- Edit crop information
- Delete crops
- Filter by disease status
- Display crop area and planting date

### 4. Reminder System
- Create reminders for irrigation, fertilizer, pesticide
- Set reminder dates
- View upcoming reminders
- Mark reminders as complete
- Edit and delete reminders
- Filter by status (pending, completed)

### 5. AI Plant Disease Detection
- Upload plant images
- Send to FastAPI AI service
- Get disease predictions
- View confidence levels
- Get treatment recommendations
- Associate analysis with crops
- View analysis history

## API Integration

All API calls are centralized in `src/services/api.js` with:
- Automatic JWT token injection in headers
- Base URL configuration
- Response error handling
- Request/response interceptors
- Auto-logout on 401 errors

## Styling

- Responsive grid layouts
- Mobile-first design
- Green theme (#4CAF50) for agriculture
- Smooth transitions and animations
- Accessible form designs

## Environment Variables

The frontend connects to:
```
Backend API: http://localhost:5000
AI Service: http://localhost:8000 (for image analysis)
```

These can be modified in `src/services/api.js`

## Production Build

```bash
npm run build
```

Creates optimized production build in `build/` directory.

## Troubleshooting

- **CORS Issues**: Ensure backend has CORS enabled
- **API Not Found**: Check that backend is running on port 5000
- **Image Upload Fails**: Ensure backend file upload directory exists
- **AI Service Error**: Check that Python FastAPI service is running on port 8000

## Future Enhancements

- Dark mode theme
- Multi-language support
- Offline functionality with service workers
- Mobile app with React Native
- Advanced analytics and charts
- Weather integration
- Soil testing recommendations
