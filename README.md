# Toastmaster Voting Application

A modern, interactive voting platform designed for Toastmasters clubs with a beautiful interface featuring Toastmasters brand colors and theme.

## Features

### Admin Interface
- Secure password-protected admin panel
- Create and manage voting categories
- Configure single-choice or multiple-choice voting per category
- Real-time vote visualization with pie charts and bar charts
- View detailed voting statistics and percentages
- Delete categories and reset votes
- Beautiful dashboard with Toastmasters branding

### Voter Interface
- Simple, user-friendly voting experience
- No registration required
- View all active voting categories
- Vote according to category settings (single or multiple choice)
- Automatic vote tracking to prevent duplicate voting
- Interactive UI with smooth animations
- Toastmasters-themed design with brand colors

## Technology Stack

- **Frontend**: React 18 with Vite
- **Backend**: Node.js with Express
- **Database**: MongoDB
- **Charts**: Recharts for data visualization
- **Icons**: Lucide React for modern icons
- **Styling**: Custom CSS with Toastmasters brand colors

## Prerequisites

Before running this application, make sure you have the following installed:

- Node.js (v14 or higher)
- MongoDB (v4.4 or higher)
- npm or yarn package manager

## Installation

### 1. Install MongoDB

**Windows:**
- Download MongoDB Community Server from https://www.mongodb.com/try/download/community
- Install and start MongoDB service

**Mac:**
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

**Linux:**
```bash
sudo apt-get install mongodb
sudo systemctl start mongodb
```

### 2. Install Backend Dependencies

```bash
cd backend
npm install
```

### 3. Install Frontend Dependencies

```bash
cd frontend
npm install
```

## Configuration

The backend configuration is in `backend/.env`:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/toastmaster-voting
ADMIN_PASSWORD=admin123
```

You can change the `ADMIN_PASSWORD` to your preferred admin password.

## Running the Application

### Start MongoDB

Make sure MongoDB is running on your system:

```bash
# Check if MongoDB is running
mongosh

# If not running, start it:
# Windows: Start MongoDB service from Services
# Mac: brew services start mongodb-community
# Linux: sudo systemctl start mongodb
```

### Start Backend Server

```bash
cd backend
npm start
```

The backend will run on http://localhost:5000

For development with auto-reload:
```bash
npm run dev
```

### Start Frontend Application

In a new terminal:

```bash
cd frontend
npm run dev
```

The frontend will run on http://localhost:3000

## Usage Guide

### For Voters

1. Open http://localhost:3000 in your browser
2. View all available voting categories
3. Select your choices according to the category type:
   - **Single Choice**: Select one option (radio button)
   - **Multiple Choice**: Select multiple options (checkboxes)
4. Click "Submit Vote" for each category
5. Once submitted, you cannot vote again in that category

### For Admins

1. Click "Admin Panel" button in the header
2. Enter the admin password (default: `admin123`)
3. View the dashboard with:
   - Total categories and votes statistics
   - Vote results with charts (toggle between pie and bar charts)
   - Detailed percentages and rankings

4. **Create New Category:**
   - Click "Add New Category"
   - Enter category name (e.g., "Best Speaker")
   - Choose selection type (Single or Multiple)
   - Add nominations (minimum 2 required)
   - Click "Create Category"

5. **Manage Categories:**
   - Delete categories with the "Delete" button
   - Reset all votes with "Reset All Votes"
   - Refresh data with "Refresh Data"

## Design Features

### Toastmasters Branding
- **Primary Blue**: #004165 (Toastmasters main blue)
- **Red**: #E04E39 (Toastmasters accent red)
- **Gold**: #F7A51C (Toastmasters gold)
- **Light Blue**: #0080C5 (Toastmasters light blue)

### Interactive Elements
- Smooth hover animations
- Interactive icons from Lucide React
- Responsive cards with shadows
- Animated logo with pulse effect
- Color-coded selection types
- Winner highlighting with gold badge

### User Experience
- Clean, modern interface
- Mobile-responsive design
- Real-time feedback
- Loading states
- Error handling
- Success notifications

## API Endpoints

### Authentication
- `POST /api/admin/login` - Admin login

### Categories
- `GET /api/categories` - Get all categories
- `POST /api/categories` - Create new category
- `PUT /api/categories/:id` - Update category
- `DELETE /api/categories/:id` - Delete category

### Voting
- `POST /api/vote` - Submit a vote
- `GET /api/results` - Get voting results

### Admin
- `POST /api/admin/reset-votes` - Reset all votes

## Project Structure

```
toastmaster-voting/
├── backend/
│   ├── models/
│   │   ├── Category.js      # Category and Nomination schema
│   │   └── Vote.js          # Vote schema
│   ├── .env                 # Environment variables
│   ├── server.js            # Express server and API routes
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── VoterPage.jsx       # Voter interface
│   │   │   ├── AdminLogin.jsx      # Admin login page
│   │   │   └── AdminDashboard.jsx  # Admin dashboard
│   │   ├── App.jsx          # Main app component with routing
│   │   ├── main.jsx         # React entry point
│   │   └── index.css        # Global styles with Toastmasters theme
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
└── README.md
```

## Security Notes

- The current implementation uses a simple password for admin authentication
- For production use, consider implementing:
  - JWT tokens for session management
  - Stronger authentication methods
  - Rate limiting
  - HTTPS encryption
  - Environment-based configuration

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running
- Check the connection string in `.env`
- Verify MongoDB port (default: 27017)

### Port Already in Use
- Change the port in `backend/.env` or `frontend/vite.config.js`
- Kill the process using the port

### Cannot Submit Vote
- Clear browser localStorage
- Check browser console for errors
- Verify backend is running

### Admin Login Not Working
- Check the password in `backend/.env`
- Verify backend server is running
- Check browser console for network errors

## Future Enhancements

- Real-time updates with WebSockets
- Email notifications for new polls
- Export results to PDF/Excel
- Multiple admin accounts
- Voting time limits
- Anonymous voting option
- Vote analytics and insights
- Mobile app version

## License

This project is open source and available for Toastmasters clubs to use and modify.

## Support

For issues or questions, please contact your system administrator or developer.

---

Built with ❤️ for Toastmasters International
