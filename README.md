# Travel Journal Application - Full Stack Setup

## Project Structure

- **Travel_Journal_Backend**: Node.js/Express backend with MongoDB
- **Travel_Journal_Frontend**: React frontend with NGINX
- **getting-started-app**: Sample application

## Prerequisites

- Docker & Docker Compose
- Node.js 18+ (for local development)
- MongoDB (or use Docker)

## Environment Variables

### Backend (.env or docker-compose.yml)

Create a `.env` file in `Travel_Journal_Backend/`:

```
MONGO_URI=mongodb://mongodb:27017/travelDB
JWT_SECRET=your_secure_jwt_secret_key_here
PORT=5000
GEMINI_API_URL=https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent
GEMINI_API_KEY=your_gemini_api_key_here
```

### Frontend (.env or .env.local)

Create a `.env.local` file in `Travel_Journal_Frontend/`:

```
REACT_APP_API_URL=http://localhost:5000/
```

## Running with Docker Compose

### 1. Update Environment Variables

Edit the main `docker-compose.yml` and replace:
- `JWT_SECRET` - use a strong random string
- `GEMINI_API_KEY` - get from [Google AI Studio](https://makersuite.google.com/app/apikey)

### 2. Start Services

```bash
docker-compose up -d
```

This will start:
- MongoDB on `localhost:27017`
- Backend API on `localhost:5000`
- Frontend on `localhost:3000`

### 3. Access the Application

- Frontend: http://localhost:3000
- Backend API: http://localhost:5000/api

## Local Development

### Backend

```bash
cd Travel_Journal_Backend
npm install
npm run dev
```

### Frontend

```bash
cd Travel_Journal_Frontend
npm install
npm start
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

### Journals
- `GET /api/journals` - Get all journals
- `POST /api/journals` - Create new journal
- `GET /api/journals/:id` - Get journal by ID
- `POST /api/journals/:id/upvote` - Upvote journal
- `DELETE /api/journals/:id` - Delete journal

### Users
- `GET /api/users/:id` - Get user profile
- `PUT /api/users/:id` - Update user profile

### AI Features
- `POST /api/ai/itinerary` - Generate AI itinerary
- `POST /api/ai/recommendations` - Get AI recommendations
- `GET /api/ai/user-itineraries` - Get user's itineraries

### Photos
- `POST /api/photos` - Upload photo
- `GET /api/photos/:id` - Download photo

## Key Fixes Applied

1. ✅ Fixed MongoDB connection string (`MONGO_URI`)
2. ✅ Added missing environment variables (JWT_SECRET, GEMINI keys)
3. ✅ Fixed React build folder path (build, not dist)
4. ✅ Added API URL fallback in frontend
5. ✅ Fixed SignUp form state (added avatar)
6. ✅ Implemented proper file upload handling
7. ✅ Added NGINX configuration for React Router
8. ✅ Removed conflicting docker-compose.yml from frontend
9. ✅ Created .env.example files for reference

## Troubleshooting

### Backend doesn't connect to MongoDB
- Ensure `MONGO_URI` matches the MongoDB container name: `mongodb://mongodb:27017`
- Check if MongoDB is running: `docker ps`

### Frontend can't reach backend
- Verify `REACT_APP_API_URL` is correctly set
- Check network connectivity between containers
- Frontend should be able to reach http://backend:5000 internally

### Gemini API errors
- Verify `GEMINI_API_KEY` is valid from Google AI Studio
- Check API quota and rate limits

## Docker Compose Services

```yaml
mongodb    # MongoDB database
backend    # Node.js backend API
frontend   # React app served by NGINX
```

All services are configured to restart automatically and have proper dependencies defined.
