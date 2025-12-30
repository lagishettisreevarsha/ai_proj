const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static('public'));

// Data file paths
const CROPS_FILE = path.join(__dirname, 'data', 'crops.json');
const FARMERS_FILE = path.join(__dirname, 'data', 'farmers.json');

// Initialize data files
const initializeData = () => {
  const dataDir = path.join(__dirname, 'data');
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir);
  }

  if (!fs.existsSync(CROPS_FILE)) {
    const initialCrops = [
      {
        id: 1,
        name: "Wheat",
        season: "Winter",
        plantingDate: "2024-11-15",
        harvestDate: "2025-04-20",
        area: "50 acres",
        status: "Growing",
        farmer: "John Smith"
      },
      {
        id: 2,
        name: "Rice",
        season: "Monsoon",
        plantingDate: "2024-06-10",
        harvestDate: "2024-10-15",
        area: "30 acres",
        status: "Harvested",
        farmer: "Mary Johnson"
      },
      {
        id: 3,
        name: "Corn",
        season: "Summer",
        plantingDate: "2024-05-20",
        harvestDate: "2024-09-15",
        area: "40 acres",
        status: "Harvested",
        farmer: "Robert Davis"
      },
      {
        id: 4,
        name: "Soybeans",
        season: "Summer",
        plantingDate: "2024-05-25",
        harvestDate: "2024-10-10",
        area: "35 acres",
        status: "Harvested",
        farmer: "Sarah Wilson"
      },
      {
        id: 5,
        name: "Tomatoes",
        season: "Spring",
        plantingDate: "2024-03-15",
        harvestDate: "2024-07-30",
        area: "15 acres",
        status: "Harvested",
        farmer: "Michael Brown"
      },
      {
        id: 6,
        name: "Potatoes",
        season: "Spring",
        plantingDate: "2024-04-01",
        harvestDate: "2024-08-15",
        area: "25 acres",
        status: "Harvested",
        farmer: "Lisa Garcia"
      },
      {
        id: 7,
        name: "Carrots",
        season: "Winter",
        plantingDate: "2024-12-01",
        harvestDate: "2025-03-15",
        area: "20 acres",
        status: "Growing",
        farmer: "David Martinez"
      },
      {
        id: 8,
        name: "Lettuce",
        season: "Spring",
        plantingDate: "2025-02-15",
        harvestDate: "2025-05-01",
        area: "10 acres",
        status: "Planted",
        farmer: "Jennifer Lee"
      },
      {
        id: 9,
        name: "Onions",
        season: "Winter",
        plantingDate: "2024-11-20",
        harvestDate: "2025-04-30",
        area: "18 acres",
        status: "Growing",
        farmer: "James Anderson"
      },
      {
        id: 10,
        name: "Peppers",
        season: "Summer",
        plantingDate: "2025-03-01",
        harvestDate: "2025-08-15",
        area: "12 acres",
        status: "Planted",
        farmer: "Amanda Taylor"
      },
      {
        id: 11,
        name: "Cabbage",
        season: "Winter",
        plantingDate: "2024-12-10",
        harvestDate: "2025-04-05",
        area: "22 acres",
        status: "Growing",
        farmer: "Kevin White"
      },
      {
        id: 12,
        name: "Spinach",
        season: "Winter",
        plantingDate: "2024-11-30",
        harvestDate: "2025-02-28",
        area: "8 acres",
        status: "Ready",
        farmer: "Nicole Harris"
      }
    ];
    fs.writeFileSync(CROPS_FILE, JSON.stringify(initialCrops, null, 2));
  }

  if (!fs.existsSync(FARMERS_FILE)) {
    const initialFarmers = [
      {
        id: 1,
        name: "John Smith",
        email: "john.smith@farm.com",
        phone: "123-456-7890",
        location: "California",
        totalArea: "100 acres"
      },
      {
        id: 2,
        name: "Mary Johnson",
        email: "mary.johnson@farm.com",
        phone: "098-765-4321",
        location: "Texas",
        totalArea: "75 acres"
      },
      {
        id: 3,
        name: "Robert Davis",
        email: "robert.davis@farm.com",
        phone: "555-123-4567",
        location: "Iowa",
        totalArea: "120 acres"
      },
      {
        id: 4,
        name: "Sarah Wilson",
        email: "sarah.wilson@farm.com",
        phone: "444-987-6543",
        location: "Nebraska",
        totalArea: "85 acres"
      },
      {
        id: 5,
        name: "Michael Brown",
        email: "michael.brown@farm.com",
        phone: "333-555-7777",
        location: "Kansas",
        totalArea: "95 acres"
      },
      {
        id: 6,
        name: "Lisa Garcia",
        email: "lisa.garcia@farm.com",
        phone: "222-444-8888",
        location: "Illinois",
        totalArea: "110 acres"
      },
      {
        id: 7,
        name: "David Martinez",
        email: "david.martinez@farm.com",
        phone: "111-333-9999",
        location: "Wisconsin",
        totalArea: "65 acres"
      },
      {
        id: 8,
        name: "Jennifer Lee",
        email: "jennifer.lee@farm.com",
        phone: "666-222-1111",
        location: "Minnesota",
        totalArea: "80 acres"
      },
      {
        id: 9,
        name: "James Anderson",
        email: "james.anderson@farm.com",
        phone: "777-888-2222",
        location: "Ohio",
        totalArea: "90 acres"
      },
      {
        id: 10,
        name: "Amanda Taylor",
        email: "amanda.taylor@farm.com",
        phone: "888-999-3333",
        location: "Indiana",
        totalArea: "70 acres"
      },
      {
        id: 11,
        name: "Kevin White",
        email: "kevin.white@farm.com",
        phone: "999-111-4444",
        location: "Michigan",
        totalArea: "105 acres"
      },
      {
        id: 12,
        name: "Nicole Harris",
        email: "nicole.harris@farm.com",
        phone: "101-202-5555",
        location: "Missouri",
        totalArea: "60 acres"
      }
    ];
    fs.writeFileSync(FARMERS_FILE, JSON.stringify(initialFarmers, null, 2));
  }
};

// Helper functions
const readData = (filePath) => {
  try {
    const data = fs.readFileSync(filePath, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    return [];
  }
};

const writeData = (filePath, data) => {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
};

// Routes

// Get all crops
app.get('/api/crops', (req, res) => {
  const crops = readData(CROPS_FILE);
  res.json(crops);
});

// Add new crop
app.post('/api/crops', (req, res) => {
  const crops = readData(CROPS_FILE);
  const newCrop = {
    id: crops.length > 0 ? Math.max(...crops.map(c => c.id)) + 1 : 1,
    ...req.body,
    status: req.body.status || 'Planted'
  };
  crops.push(newCrop);
  writeData(CROPS_FILE, crops);
  res.status(201).json(newCrop);
});

// Update crop
app.put('/api/crops/:id', (req, res) => {
  const crops = readData(CROPS_FILE);
  const cropId = parseInt(req.params.id);
  const cropIndex = crops.findIndex(c => c.id === cropId);
  
  if (cropIndex === -1) {
    return res.status(404).json({ error: 'Crop not found' });
  }
  
  crops[cropIndex] = { ...crops[cropIndex], ...req.body };
  writeData(CROPS_FILE, crops);
  res.json(crops[cropIndex]);
});

// Delete crop
app.delete('/api/crops/:id', (req, res) => {
  const crops = readData(CROPS_FILE);
  const cropId = parseInt(req.params.id);
  const filteredCrops = crops.filter(c => c.id !== cropId);
  
  if (crops.length === filteredCrops.length) {
    return res.status(404).json({ error: 'Crop not found' });
  }
  
  writeData(CROPS_FILE, filteredCrops);
  res.json({ message: 'Crop deleted successfully' });
});

// Get all farmers
app.get('/api/farmers', (req, res) => {
  const farmers = readData(FARMERS_FILE);
  res.json(farmers);
});

// Add new farmer
app.post('/api/farmers', (req, res) => {
  const farmers = readData(FARMERS_FILE);
  const newFarmer = {
    id: farmers.length > 0 ? Math.max(...farmers.map(f => f.id)) + 1 : 1,
    ...req.body
  };
  farmers.push(newFarmer);
  writeData(FARMERS_FILE, farmers);
  res.status(201).json(newFarmer);
});

// Weather endpoint (mock data)
app.get('/api/weather', (req, res) => {
  const mockWeather = {
    location: "Farm Location",
    temperature: Math.floor(Math.random() * 15) + 20,
    humidity: Math.floor(Math.random() * 30) + 50,
    condition: ["Sunny", "Cloudy", "Rainy", "Partly Cloudy"][Math.floor(Math.random() * 4)],
    windSpeed: Math.floor(Math.random() * 10) + 5,
    forecast: [
      { day: "Today", temp: 25, condition: "Sunny" },
      { day: "Tomorrow", temp: 23, condition: "Cloudy" },
      { day: "Day 3", temp: 27, condition: "Partly Cloudy" }
    ]
  };
  res.json(mockWeather);
});

// Dashboard stats
app.get('/api/dashboard', (req, res) => {
  const crops = readData(CROPS_FILE);
  const farmers = readData(FARMERS_FILE);
  
  const stats = {
    totalCrops: crops.length,
    totalFarmers: farmers.length,
    activeCrops: crops.filter(c => c.status === 'Growing' || c.status === 'Planted').length,
    harvestedCrops: crops.filter(c => c.status === 'Harvested').length,
    totalArea: crops.reduce((sum, crop) => {
      const area = parseInt(crop.area.split(' ')[0]) || 0;
      return sum + area;
    }, 0)
  };
  
  res.json(stats);
});

// Initialize data and start server
initializeData();

app.listen(PORT, () => {
  console.log(`Agriculture Backend Server running on http://localhost:${PORT}`);
  console.log('API Endpoints:');
  console.log('- GET /api/crops - Get all crops');
  console.log('- POST /api/crops - Add new crop');
  console.log('- PUT /api/crops/:id - Update crop');
  console.log('- DELETE /api/crops/:id - Delete crop');
  console.log('- GET /api/farmers - Get all farmers');
  console.log('- POST /api/farmers - Add new farmer');
  console.log('- GET /api/weather - Get weather info');
  console.log('- GET /api/dashboard - Get dashboard stats');
});