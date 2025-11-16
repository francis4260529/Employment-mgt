# Employment Management System

A full-stack MERN (MongoDB, Express, React, Node.js) application for managing job postings and employment applications.

## Features

- **User Authentication**: Register and login with JWT-based authentication
- **Job Listings**: Browse and search available job positions
- **Job Applications**: Apply to jobs with resume and cover letter
- **Application Management**: Track application status (pending, reviewed, shortlisted, rejected, accepted)
- **Admin Dashboard**: Create, edit, and manage jobs and applications
- **Responsive Design**: Modern UI that works on all devices

## Tech Stack

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT for authentication
- bcryptjs for password hashing

### Frontend
- React 18
- React Router for navigation
- Axios for API calls
- React Toastify for notifications
- CSS3 for styling

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

## Installation

### 1. Clone the repository

```bash
git clone <repository-url>
cd Employment-mgt
```

### 2. Install Backend Dependencies

```bash
cd server
npm install
```

### 3. Install Frontend Dependencies

```bash
cd ../client
npm install
```

### 4. Environment Setup

Create a `.env` file in the `server` directory:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/employment_mgt
JWT_SECRET=your_jwt_secret_key_here
NODE_ENV=development
```

**Note**: Replace `your_jwt_secret_key_here` with a strong, random secret key for production use.

### 5. Start MongoDB

Make sure MongoDB is running on your system. If using MongoDB Atlas, update the `MONGODB_URI` in the `.env` file.

## Running the Application

### Start the Backend Server

```bash
cd server
npm run dev
```

The server will run on `http://localhost:5000`

### Start the Frontend (in a new terminal)

```bash
cd client
npm start
```

The React app will open in your browser at `http://localhost:3000`

## Usage

### As an Applicant

1. Register a new account or login
2. Browse available jobs on the Jobs page
3. Click on a job to view details
4. Apply to jobs by submitting your resume and cover letter
5. Track your applications in the "My Applications" page

### As an Admin

1. Register a new account
2. Set your role to "admin" using one of these methods:

   **Option 1: Using the helper script (Recommended)**
   ```bash
   cd server
   node scripts/createAdmin.js your-email@example.com
   ```

   **Option 2: Manually in MongoDB**
   ```javascript
   db.users.updateOne(
     { email: "your-email@example.com" },
     { $set: { role: "admin" } }
   )
   ```

3. Logout and login again to refresh your session
4. Access the Dashboard to:
   - Create new job postings
   - Edit existing jobs
   - View all applications
   - Update application statuses

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### Jobs
- `GET /api/jobs` - Get all jobs (with optional filters)
- `GET /api/jobs/:id` - Get single job
- `POST /api/jobs` - Create job (admin only)
- `PUT /api/jobs/:id` - Update job (admin only)
- `DELETE /api/jobs/:id` - Delete job (admin only)

### Applications
- `GET /api/applications` - Get applications (user's own or all if admin)
- `GET /api/applications/:id` - Get single application
- `POST /api/applications` - Create application (protected)
- `PUT /api/applications/:id` - Update application status (admin only)
- `DELETE /api/applications/:id` - Delete application

## Project Structure

```
Employment-mgt/
├── server/
│   ├── config/
│   │   └── db.js
│   ├── middleware/
│   │   └── auth.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Job.js
│   │   └── Application.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── jobRoutes.js
│   │   └── applicationRoutes.js
│   ├── server.js
│   └── package.json
├── client/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── utils/
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
└── README.md
```

## Security Features

- Password hashing with bcryptjs
- JWT token-based authentication
- Protected routes for authenticated users
- Admin-only routes for sensitive operations
- Input validation on both client and server

## Future Enhancements

- File upload for resumes
- Email notifications
- Advanced search and filtering
- Pagination for job listings
- User profile management
- Application analytics

## License

This project is open source and available under the MIT License.

## Contributing

Contributions, issues, and feature requests are welcome!

