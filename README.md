# MERN Stack Task Manager

A modern, full-stack task management application built with the MERN stack (MongoDB, Express.js, React, Node.js). This application provides a complete CRUD interface for managing tasks with features like priority levels, due dates, completion tracking, and filtering.

## 🚀 Features

### Frontend (React)
- **Modern UI/UX**: Beautiful, responsive design with gradient backgrounds and smooth animations
- **Task Management**: Create, read, update, and delete tasks
- **Priority Levels**: Set tasks as high, medium, or low priority
- **Due Dates**: Add due dates to tasks with overdue indicators
- **Completion Tracking**: Mark tasks as complete/incomplete with visual feedback
- **Filtering & Sorting**: Filter by status/priority and sort by various criteria
- **Statistics Dashboard**: View task completion rates and overview statistics
- **Real-time Updates**: Instant UI updates with toast notifications
- **Responsive Design**: Works seamlessly on desktop and mobile devices

### Backend (Express.js + MongoDB)
- **RESTful API**: Clean, well-structured API endpoints
- **MongoDB Integration**: Persistent data storage with Mongoose ODM
- **Data Validation**: Server-side validation for all inputs
- **Error Handling**: Comprehensive error handling and logging
- **CORS Support**: Cross-origin resource sharing enabled
- **Environment Configuration**: Secure environment variable management

## 🛠️ Technology Stack

### Frontend
- **React 18**: Modern React with hooks and functional components
- **React Router**: Client-side routing
- **Axios**: HTTP client for API communication
- **React Icons**: Beautiful icon library
- **React Toastify**: Toast notifications
- **CSS3**: Modern styling with gradients and animations

### Backend
- **Node.js**: JavaScript runtime environment
- **Express.js**: Web application framework
- **MongoDB**: NoSQL database
- **Mongoose**: MongoDB object modeling
- **CORS**: Cross-origin resource sharing
- **dotenv**: Environment variable management
- **bcryptjs**: Password hashing (ready for user authentication)
- **jsonwebtoken**: JWT authentication (ready for user authentication)

## 📁 Project Structure

```
mern-task-manager/
├── backend/
│   ├── config/
│   │   └── database.js          # MongoDB connection configuration
│   ├── models/
│   │   └── Task.js              # Task data model
│   ├── routes/
│   │   └── tasks.js             # Task API routes
│   ├── package.json             # Backend dependencies
│   └── server.js                # Express server setup
├── frontend/
│   ├── public/
│   │   └── index.html           # HTML template
│   ├── src/
│   │   ├── components/
│   │   │   ├── TaskForm.js      # Task creation/editing form
│   │   │   ├── TaskItem.js      # Individual task display
│   │   │   ├── TaskList.js      # Task list with filtering
│   │   │   └── Stats.js         # Statistics dashboard
│   │   ├── services/
│   │   │   └── api.js           # API service functions
│   │   ├── App.js               # Main React component
│   │   ├── index.js             # React entry point
│   │   └── index.css            # Global styles
│   └── package.json             # Frontend dependencies
├── package.json                 # Root package.json with scripts
├── .gitignore                   # Git ignore rules
└── README.md                    # This file
```

## 🚀 Getting Started

### Prerequisites

Before running this application, make sure you have the following installed:

- **Node.js** (v14 or higher)
- **npm** (v6 or higher)
- **MongoDB** (v4.4 or higher)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd mern-task-manager
   ```

2. **Install dependencies**
   ```bash
   # Install all dependencies (both frontend and backend)
   npm run install-all
   
   # Or install separately:
   npm run install-server
   npm run install-client
   ```

3. **Set up MongoDB**
   - Make sure MongoDB is running on your system
   - The application will connect to `mongodb://localhost:27017/mern_tasks`
   - You can change this in `backend/config/database.js`

4. **Environment Variables**
   - Create a `.env` file in the backend directory:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/mern_tasks
   JWT_SECRET=your_jwt_secret_key_here
   NODE_ENV=development
   ```

### Running the Application

#### Development Mode (Recommended)
```bash
# Run both frontend and backend concurrently
npm run dev
```

This will start:
- Backend server on `http://localhost:5000`
- Frontend development server on `http://localhost:3000`

#### Production Mode
```bash
# Build the frontend
npm run build

# Start the backend server
npm start
```

## 📚 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Endpoints

#### Tasks

| Method | Endpoint | Description | Body |
|--------|----------|-------------|------|
| GET | `/tasks` | Get all tasks | - |
| GET | `/tasks/:id` | Get single task | - |
| POST | `/tasks` | Create new task | `{ title, description, priority?, dueDate? }` |
| PUT | `/tasks/:id` | Update task | `{ title?, description?, completed?, priority?, dueDate? }` |
| DELETE | `/tasks/:id` | Delete task | - |

#### Health Check
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/health` | Server health check |

### Example API Usage

```javascript
// Create a new task
const newTask = {
  title: "Complete project documentation",
  description: "Write comprehensive README and API docs",
  priority: "high",
  dueDate: "2024-01-15"
};

fetch('http://localhost:5000/api/tasks', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify(newTask)
})
.then(response => response.json())
.then(data => console.log(data));
```

## 🎨 Frontend Components

### TaskForm
- Handles task creation and editing
- Form validation with error messages
- Priority selection and due date picker
- Responsive design with modern styling

### TaskItem
- Displays individual task information
- Action buttons for edit, delete, and toggle completion
- Visual indicators for priority and overdue status
- Hover effects and smooth transitions

### TaskList
- Renders list of tasks with filtering and sorting
- Filter by status (all, pending, completed) and priority
- Sort by title, priority, due date, or creation date
- Task count display

### Stats
- Dashboard showing task statistics
- Total, completed, pending, and overdue task counts
- Completion rate percentage
- Visual icons and color coding

## 🔧 Backend Architecture

### Database Schema

#### Task Model
```javascript
{
  title: String (required, max 100 chars),
  description: String (required, max 500 chars),
  completed: Boolean (default: false),
  priority: String (enum: ['low', 'medium', 'high'], default: 'medium'),
  dueDate: Date (optional),
  createdAt: Date (auto-generated),
  updatedAt: Date (auto-generated)
}
```

### API Routes Structure
- **GET /api/tasks**: Fetch all tasks with sorting
- **POST /api/tasks**: Create new task with validation
- **PUT /api/tasks/:id**: Update existing task
- **DELETE /api/tasks/:id**: Remove task from database
- **GET /api/tasks/:id**: Fetch single task by ID

### Error Handling
- Comprehensive error handling middleware
- Validation errors with descriptive messages
- Database connection error handling
- 404 route handling

## 🚀 Deployment

### Frontend Deployment (Netlify/Vercel)
1. Build the frontend: `npm run build`
2. Deploy the `build` folder to your hosting service
3. Set environment variable `REACT_APP_API_URL` to your backend URL

### Backend Deployment (Heroku/Railway)
1. Set up MongoDB Atlas for production database
2. Configure environment variables in your hosting platform
3. Deploy the backend folder

### Environment Variables for Production
```env
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/mern_tasks
JWT_SECRET=your_secure_jwt_secret
NODE_ENV=production
```

## 🔮 Future Enhancements

### Planned Features
- **User Authentication**: JWT-based login/registration system
- **User-specific Tasks**: Tasks tied to individual user accounts
- **Task Categories**: Organize tasks into different categories
- **File Attachments**: Upload files to tasks
- **Task Comments**: Add comments and notes to tasks
- **Email Notifications**: Reminders for due dates
- **Dark Mode**: Toggle between light and dark themes
- **Drag & Drop**: Reorder tasks with drag and drop
- **Bulk Operations**: Select and perform actions on multiple tasks
- **Export/Import**: Export tasks to CSV or import from other tools

### Technical Improvements
- **Testing**: Unit and integration tests
- **TypeScript**: Add type safety to the codebase
- **State Management**: Implement Redux or Context API for complex state
- **PWA**: Make it a Progressive Web App
- **Real-time Updates**: WebSocket integration for live updates
- **Caching**: Implement Redis for better performance
- **API Rate Limiting**: Add rate limiting for API endpoints

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit your changes: `git commit -am 'Add some feature'`
4. Push to the branch: `git push origin feature-name`
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👨‍💻 Author

Created with ❤️ by [Your Name]

## 🙏 Acknowledgments

- React team for the amazing framework
- Express.js for the robust backend framework
- MongoDB for the flexible database solution
- All the open-source contributors who made this possible

---

**Happy Task Managing! 🎉**
