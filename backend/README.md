# Agriculture Management System - Backend

A simple Node.js backend API for managing agricultural data including crops, farmers, and weather information.

## Features

- **Crop Management**: Add, view, update, and delete crop records
- **Farmer Management**: Manage farmer information and profiles
- **Weather API**: Mock weather data for agricultural planning
- **Dashboard Stats**: Overview statistics for the farm management system
- **JSON File Storage**: Simple file-based data storage (no database required)

## API Endpoints

### Crops
- `GET /api/crops` - Get all crops
- `POST /api/crops` - Add new crop
- `PUT /api/crops/:id` - Update crop
- `DELETE /api/crops/:id` - Delete crop

### Farmers
- `GET /api/farmers` - Get all farmers
- `POST /api/farmers` - Add new farmer

### Weather
- `GET /api/weather` - Get current weather and forecast

### Dashboard
- `GET /api/dashboard` - Get dashboard statistics

## Installation & Setup

1. **Install Node.js** (if not already installed)
   - Download from: https://nodejs.org/
   - Verify installation: `node --version`

2. **Install Dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Start the Server**
   ```bash
   npm start
   ```
   
   Or for development with auto-restart:
   ```bash
   npm run dev
   ```

4. **Server will start on**: http://localhost:3000

## Data Storage

The application uses JSON files for data storage:
- `data/crops.json` - Stores crop information
- `data/farmers.json` - Stores farmer information

These files are automatically created with sample data when the server starts for the first time.

## Sample Data

The system comes with pre-loaded sample data:
- 2 sample crops (Wheat and Rice)
- 2 sample farmers (John Smith and Mary Johnson)

## Dependencies

- **express**: Web framework for Node.js
- **cors**: Enable Cross-Origin Resource Sharing
- **body-parser**: Parse incoming request bodies
- **nodemon**: Development dependency for auto-restart

## Usage

Once the server is running, you can:
1. Access the API endpoints directly via HTTP requests
2. Use the frontend application to interact with the data
3. View server logs in the console for debugging

The server will automatically create the necessary data directory and files on first run.