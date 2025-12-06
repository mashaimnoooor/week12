# Frontend-Backend Integration Guide

## Overview
This project consists of a NestJS backend (todo API) and a Next.js frontend (blog/todo UI).

## Backend Setup (NestJS)

### Prerequisites
- Node.js installed
- PostgreSQL database running

### Steps
1. Navigate to backend directory:
   ```bash
   cd week12-backend-main/week12-backend-main
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure database connection in `src/app.module.ts` (ensure PostgreSQL is configured)

4. Start the backend server:
   ```bash
   npm run start:dev
   ```
   
   Backend will run on: `http://localhost:3001`

### API Endpoints
- `GET /todo` - Get all todos
- `GET /todo/:id` - Get single todo
- `POST /todo` - Create new todo (body: { title, description })
- `PUT /todo/:id` - Update todo (body: { title, description })
- `DELETE /todo/:id` - Delete todo

## Frontend Setup (Next.js)

### Steps
1. Navigate to frontend directory:
   ```bash
   cd week12-todo-main/week12-todo-main
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. The `.env.local` file is already configured with:
   ```
   NEXT_PUBLIC_API_URL=http://localhost:3001
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```
   
   Frontend will run on: `http://localhost:3000`

## Integration Features

### Centralized API Client
- All API calls are centralized in `src/lib/api.js`
- Uses environment variable for backend URL
- Includes error handling for all requests

### Components
- **Slider** - Landing page with navigation
- **Blogs Page** (`/blogs`) - Displays all todos/blogs
- **CustomDialog** - Modal for creating/editing todos
- **CustomCard** - Individual todo card with edit/delete actions
- **CustomAlert** - Success/error notifications

### CORS Configuration
Backend is configured to accept requests from `http://localhost:3000`

## Testing the Integration

1. Start the backend server (port 3001)
2. Start the frontend server (port 3000)
3. Navigate to `http://localhost:3000/blogs`
4. Try creating, editing, and deleting blogs

## Environment Variables

### Frontend (.env.local)
```
NEXT_PUBLIC_API_URL=http://localhost:3001
```

To change the backend URL (e.g., for production), update this variable.

## Troubleshooting

### CORS Errors
- Ensure backend CORS is configured for your frontend URL
- Check `week12-backend-main/week12-backend-main/src/main.ts`

### Connection Refused
- Verify backend is running on port 3001
- Check if PostgreSQL database is running
- Verify `.env.local` has correct API URL

### Data Not Loading
- Check browser console for errors
- Verify backend API endpoints are responding
- Check network tab in browser DevTools
