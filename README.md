# Agriculture Management System

A complete full-stack web application for managing agricultural operations, including crop tracking, farmer management, weather monitoring, and comprehensive dashboard analytics.

## 🌾 Project Overview

This agriculture management system helps farmers and agricultural organizations track their crops, manage farmer information, monitor weather conditions, and get insights through a comprehensive dashboard.

## 🚀 Features

- **Dashboard Analytics**: Overview of farm statistics and recent activities
- **Crop Management**: Complete CRUD operations for crop tracking
- **Farmer Management**: Manage farmer profiles and contact information  
- **Weather Monitoring**: Current weather and forecast information
- **Responsive Design**: Works seamlessly on all devices
- **Real-time Updates**: Live data synchronization between frontend and backend

## 🛠️ Technology Stack

### Backend
- **Node.js** with Express.js framework
- **JSON file storage** (no database setup required)
- **CORS enabled** for cross-origin requests
- **RESTful API** design

### Frontend  
- **HTML5, CSS3, JavaScript** (vanilla - no frameworks)
- **Responsive design** with CSS Grid and Flexbox
- **Font Awesome icons** for better UX
- **Modern UI/UX** with animations and transitions

## 📋 Prerequisites

- **Node.js** (version 14 or higher)
- **npm** (comes with Node.js)
- **Web browser** (Chrome, Firefox, Safari, or Edge)

## 🔧 Installation & Setup

### 1. Clone or Download the Project
```bash
# If using git
git clone <repository-url>
cd agriculture-management-system

# Or download and extract the ZIP file
```

### 2. Backend Setup
```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Start the backend server
npm start
```

The backend server will start on **http://localhost:3000**

### 3. Frontend Setup
```bash
# Navigate to frontend directory (in a new terminal)
cd frontend

# Option 1: Open directly in browser
# Simply open index.html in your web browser

# Option 2: Use a local web server (recommended)
# If you have Python installed:
python -m http.server 8080

# Or if you have Node.js http-server:
npm install -g http-server
http-server -p 8080
```

The frontend will be available at **http://localhost:8080** (if using local server)

## 🎯 Quick Start Guide

1. **Start the Backend**:
   ```bash
   cd backend
   npm install
   npm start
   ```
   ✅ Backend running on http://localhost:3000

2. **Open the Frontend**:
   - Open `frontend/index.html` in your browser
   - Or use a local server for better experience

3. **Explore the Application**:
   - **Dashboard**: View farm statistics and overview
   - **Crops**: Add, edit, and manage crop information
   - **Farmers**: Manage farmer profiles
   - **Weather**: Check current weather and forecast

## 📱 Application Sections

### Dashboard
- Total crops, farmers, and statistics
- Active vs harvested crops overview
- Recent activities and updates

### Crop Management
- Add new crops with planting and harvest dates
- Track crop status (Planted, Growing, Ready, Harvested)
- Edit and delete existing crops
- View crop details in organized cards

### Farmer Management  
- Add farmer profiles with contact information
- View farmer location and total farm area
- Manage farmer database

### Weather Information
- Current weather conditions
- Temperature, humidity, wind speed
- 3-day weather forecast
- Weather-appropriate visual design

## 🔌 API Endpoints

### Crops
- `GET /api/crops` - Get all crops
- `POST /api/crops` - Add new crop
- `PUT /api/crops/:id` - Update crop
- `DELETE /api/crops/:id` - Delete crop

### Farmers
- `GET /api/farmers` - Get all farmers
- `POST /api/farmers` - Add new farmer

### Weather & Dashboard
- `GET /api/weather` - Get weather information
- `GET /api/dashboard` - Get dashboard statistics

## 💾 Data Storage

The application uses JSON files for simple data storage:
- `backend/data/crops.json` - Crop information
- `backend/data/farmers.json` - Farmer information

Sample data is automatically created on first run.

## 🎨 Screenshots & Features

- **Modern UI**: Clean, professional interface
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Interactive Elements**: Modals, forms, and real-time updates
- **Visual Feedback**: Success/error messages and loading states

## 🔧 Customization

### Backend Configuration
- Change port in `backend/server.js` (default: 3000)
- Modify data structure in JSON files
- Add new API endpoints as needed

### Frontend Configuration  
- Update `API_BASE_URL` in `frontend/script.js` if backend port changes
- Customize styling in `frontend/styles.css`
- Add new features in `frontend/script.js`

## 🐛 Troubleshooting

### Common Issues

**"Failed to connect to server"**
- Ensure backend is running on port 3000
- Check if Node.js is properly installed
- Verify no other application is using port 3000

**Frontend not loading data**
- Confirm backend server is running
- Check browser console for error messages
- Ensure CORS is enabled (already configured)

**Port conflicts**
- Change backend port in `server.js`
- Update `API_BASE_URL` in frontend `script.js`

## 📈 Future Enhancements

- User authentication and role-based access
- Database integration (MongoDB, PostgreSQL)
- Advanced reporting and analytics
- Mobile app development
- Integration with weather APIs
- Inventory management features
- Financial tracking and reporting

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is open source and available under the MIT License.

## 📞 Support

For questions or issues:
1. Check the troubleshooting section
2. Review the individual README files in backend/ and frontend/
3. Check browser console for error messages
4. Ensure all prerequisites are installed

---

**Happy Farming! 🌱**