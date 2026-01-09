# NoteVault - Secure Notes Management Platform

**NoteVault** is a modern, secure notes management platform that allows users to create, organize, and manage their personal notes with ease. Built with a focus on security and user experience, NoteVault provides a safe vault for all your important thoughts, ideas, and reminders.

A full-stack web application with authentication and CRUD operations for managing notes.

## Features

- **Authentication**
  - User sign-up with email validation
  - User login with JWT-based authentication
  - Password validation (minimum 6 characters)
  - Secure password hashing with bcrypt

- **CRUD Operations**
  - Create new notes with title and content
  - View all notes in a beautiful grid layout
  - Edit existing notes
  - Delete notes with confirmation

- **Database**
  - SQLite database (no setup required)
  - Automatic table creation on first run

## Tech Stack

- **Frontend**: React 18 + Vite
- **Backend**: Node.js + Express
- **Database**: SQLite
- **Authentication**: JWT (JSON Web Tokens)
- **Styling**: CSS3 with modern gradients

## Project Structure

```
notevault/
├── backend/
│   ├── server.js          # Express server with API routes
│   ├── package.json       # Backend dependencies
│   └── database.sqlite    # SQLite database (created automatically)
├── frontend/
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── utils/         # Utility functions
│   │   ├── App.jsx        # Main app component
│   │   └── main.jsx       # Entry point
│   ├── package.json       # Frontend dependencies
│   └── vite.config.js     # Vite configuration
└── README.md
```

## Setup Instructions

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Step 1: Install Backend Dependencies

```bash
cd backend
npm install
```

### Step 2: Install Frontend Dependencies

```bash
cd ../frontend
npm install
```

### Step 3: Start the Backend Server

From the `backend` directory:

```bash
npm start
```

Or for development with auto-reload:

```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### Step 4: Start the Frontend Development Server

From the `frontend` directory (in a new terminal):

```bash
npm run dev
```

The frontend will run on `http://localhost:3000`

### Step 5: Access the Application

Open your browser and navigate to:
```
http://localhost:3000
```

## Usage

1. **Sign Up**: Click "Sign up" to create a new account
   - Enter a valid email address
   - Enter a password (minimum 6 characters)
   - Confirm your password

2. **Login**: Use your credentials to log in

3. **Create Notes**: Click "New Note" button to create a note
   - Title is required
   - Content is optional

4. **View Notes**: All your notes are displayed in a grid layout

5. **Edit Notes**: Click the edit icon (✏️) on any note to modify it

6. **Delete Notes**: Click the delete icon (🗑️) on any note to remove it

7. **Logout**: Click the "Logout" button to sign out

## API Endpoints

### Authentication

- `POST /api/auth/signup` - Create a new user account
- `POST /api/auth/login` - Login with email and password

### Notes (Requires Authentication)

- `GET /api/notes` - Get all notes for the authenticated user
- `GET /api/notes/:id` - Get a specific note
- `POST /api/notes` - Create a new note
- `PUT /api/notes/:id` - Update a note
- `DELETE /api/notes/:id` - Delete a note

## Database Schema

### Users Table
- `id` (INTEGER, PRIMARY KEY)
- `email` (TEXT, UNIQUE, NOT NULL)
- `password` (TEXT, NOT NULL) - Hashed with bcrypt
- `created_at` (DATETIME)

### Notes Table
- `id` (INTEGER, PRIMARY KEY)
- `user_id` (INTEGER, FOREIGN KEY)
- `title` (TEXT, NOT NULL)
- `content` (TEXT)
- `created_at` (DATETIME)
- `updated_at` (DATETIME)

## Security Features

- Passwords are hashed using bcrypt (10 rounds)
- JWT tokens for authentication (7-day expiration)
- Input validation on both client and server
- SQL injection protection via parameterized queries
- CORS enabled for frontend-backend communication

## Environment Variables (Optional)

You can create a `.env` file in the `backend` directory:

```
PORT=5000
JWT_SECRET=your-secret-key-here
```

## Production Build

To build the frontend for production:

```bash
cd frontend
npm run build
```

The built files will be in the `frontend/dist` directory.

## Troubleshooting

- **Port already in use**: Change the port in `backend/server.js` or `frontend/vite.config.js`
- **Database errors**: Delete `backend/database.sqlite` and restart the server
- **CORS errors**: Ensure the backend is running and the proxy is configured correctly in `vite.config.js`

## License

This project is open source and available for educational purposes.

