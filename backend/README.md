# Agro Assist - Backend

## Project Overview

Backend API for Agro Assist - Agricultural Management System built with Node.js, Express.js, and MongoDB

## Features

- User Authentication with JWT
- RESTful API for Crop Management
- Reminder System for farmers
- Plant Disease Detection integration with FastAPI
- File upload handling with Multer
- Database models with Mongoose
- Error handling middleware
- Input validation

## Project Structure

```
backend/
├── config/
│   └── db.js                 # MongoDB connection
├── models/
│   ├── User.js              # User model with password hashing
│   ├── Crop.js              # Crop model
│   └── Reminder.js          # Reminder model
├── controllers/
│   ├── authController.js    # Auth logic
│   ├── cropController.js    # Crop CRUD logic
│   ├── reminderController.js # Reminder logic
│   └── aiController.js      # AI integration logic
├── routes/
│   ├── auth.js              # Auth endpoints
│   ├── crops.js             # Crop endpoints
│   ├── reminders.js         # Reminder endpoints
│   └── ai.js                # AI endpoints
├── middleware/
│   ├── auth.js              # JWT verification
│   └── multer.js            # File upload config
├── uploads/                 # Uploaded images directory
├── .env                     # Environment variables
├── server.js                # Main server file
└── package.json
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)
- `POST /api/auth/logout` - Logout user (protected)

### Crops
- `POST /api/crops` - Create crop (protected)
- `GET /api/crops` - Get all crops (protected)
- `GET /api/crops/summary` - Get crop statistics (protected)
- `GET /api/crops/:id` - Get single crop (protected)
- `PUT /api/crops/:id` - Update crop (protected)
- `DELETE /api/crops/:id` - Delete crop (protected)

### Reminders
- `POST /api/reminders` - Create reminder (protected)
- `GET /api/reminders` - Get all reminders (protected)
- `GET /api/reminders/upcoming` - Get upcoming reminders (protected)
- `PUT /api/reminders/:id` - Update reminder (protected)
- `DELETE /api/reminders/:id` - Delete reminder (protected)
- `PATCH /api/reminders/:id/complete` - Mark complete (protected)

### AI Service
- `POST /api/ai/analyze` - Analyze plant image (protected)
- `GET /api/ai/history` - Get analysis history (protected)

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB running locally or MongoDB Atlas connection
- Python FastAPI running on port 8000 (for AI features)

### Steps

1. **Navigate to backend directory**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   
   Create/edit `.env` file:
   ```env
   MONGODB_URI=mongodb://localhost:27017/agroassist
   PORT=5000
   NODE_ENV=development
   JWT_SECRET=your_secret_key_here_change_in_production
   JWT_EXPIRE=7d
   AI_SERVICE_URL=http://localhost:8000
   MAX_FILE_SIZE=5242880
   ```

4. **Start MongoDB**
   
   If using local MongoDB:
   ```bash
   mongod
   ```

5. **Run backend server**
   
   **Development mode** (with auto-reload):
   ```bash
   npm run dev
   ```
   
   **Production mode**:
   ```bash
   npm start
   ```

   Server will run at `http://localhost:5000`

## Technologies Used

- **Express.js** - Web framework
- **Mongoose** - MongoDB ODM
- **JWT** - Authentication
- **Bcrypt** - Password hashing
- **Multer** - File upload
- **Axios** - HTTP client (for AI service)
- **Dotenv** - Environment variables
- **CORS** - Cross-origin requests

## Authentication Flow

1. User registers with email, password, and name
2. Password is hashed with bcrypt before storage
3. Login returns JWT token
4. Token is included in Authorization header: `Bearer <token>`
5. Protected routes verify token with middleware
6. Token expires after 7 days (configurable)

## Database Schema

### User
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  createdAt: Date,
  updatedAt: Date
}
```

### Crop
```javascript
{
  cropName: String,
  area: Number,
  plantingDate: Date,
  notes: String,
  userId: ObjectId (ref: User),
  imageUrl: String,
  diseaseStatus: String (healthy, diseased, unknown),
  createdAt: Date,
  updatedAt: Date
}
```

### Reminder
```javascript
{
  cropName: String,
  reminderType: String (irrigation, fertilizer, pesticide, other),
  date: Date,
  notes: String,
  userId: ObjectId (ref: User),
  completed: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

## Error Handling

- Validation errors (400)
- Authentication errors (401)
- Not found errors (404)
- Server errors (500)
- All errors return JSON with `success` and `message` fields

## Security Features

- Password hashing with bcrypt (10 rounds)
- JWT for stateless authentication
- CORS enabled for cross-origin requests
- File upload validation (image types only)
- File size limit (5MB default)
- User data isolation (users can only access their data)

## File Upload

- Located in `backend/uploads/` directory
- Images are renamed with timestamp + random number
- Only JPEG, PNG, GIF, and JPG allowed
- Max file size: 5MB
- Served as static files at `/uploads/:filename`

## AI Service Integration

- Backend forwards images to Python FastAPI service
- Expects response with disease_name, confidence, recommendation
- Saves analysis results to crop record
- Falls back gracefully if AI service unavailable

## Environment Setup

### For Development
- Use MongoDB locally or MongoDB Atlas
- Set NODE_ENV=development
- Use ngrok or similar for tunneling if needed

### For Production
- Use MongoDB Atlas for cloud database
- Set NODE_ENV=production
- Change JWT_SECRET to strong random value
- Use environment variables from hosting platform
- Enable HTTPS
- Set proper CORS origins

## Troubleshooting

- **MongoDB Connection Failed**: Check connection string and ensure mongod is running
- **Port 5000 Already in Use**: Change PORT in .env or kill process using port 5000
- **CORS Errors**: Ensure CORS middleware is enabled
- **JWT Errors**: Verify token format and secret key
- **File Upload Issues**: Check uploads directory exists and has write permissions
- **AI Service Error**: Ensure FastAPI service is running on port 8000

## Performance Optimization

- Use indexes on frequently queried fields (email, userId)
- Implement pagination for large data sets
- Cache frequently accessed data
- Use compression middleware for responses

## Future Enhancements

- Add weather API integration
- Implement push notifications
- Add crop yield predictions
- Create mobile app backend
- Add reporting and analytics
- Implement data export features
- Add farmer community forum
- Integration with IoT sensors
