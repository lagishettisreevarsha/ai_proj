// API Configuration
const API_BASE_URL = 'http://localhost:3000/api';

// Global state
let currentCrops = [];
let currentFarmers = [];
let editingCropId = null;

// DOM Elements
const navButtons = document.querySelectorAll('.nav-btn');
const sections = document.querySelectorAll('.section');
const refreshBtn = document.getElementById('refreshBtn');

// Modal elements
const cropModal = document.getElementById('cropModal');
const farmerModal = document.getElementById('farmerModal');
const cropForm = document.getElementById('cropForm');
const farmerForm = document.getElementById('farmerForm');

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    initializeModals();
    loadDashboardData();
    loadAllData();
});

// Navigation
function initializeNavigation() {
    navButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetSection = button.dataset.section;
            showSection(targetSection);
            
            // Update active nav button
            navButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
        });
    });
    
    refreshBtn.addEventListener('click', () => {
        loadAllData();
        showMessage('Data refreshed successfully!', 'success');
    });
}

function showSection(sectionId) {
    sections.forEach(section => {
        section.classList.remove('active');
    });
    document.getElementById(sectionId).classList.add('active');
    
    // Load section-specific data
    switch(sectionId) {
        case 'dashboard':
            loadDashboardData();
            break;
        case 'crops':
            loadCrops();
            break;
        case 'farmers':
            loadFarmers();
            break;
        case 'weather':
            loadWeather();
            break;
    }
}

// API Functions
async function apiRequest(endpoint, options = {}) {
    try {
        const response = await fetch(`${API_BASE_URL}${endpoint}`, {
            headers: {
                'Content-Type': 'application/json',
                ...options.headers
            },
            ...options
        });
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        return await response.json();
    } catch (error) {
        console.error('API request failed:', error);
        showMessage('Failed to connect to server. Please make sure the backend is running.', 'error');
        throw error;
    }
}

// Dashboard Functions
async function loadDashboardData() {
    try {
        const stats = await apiRequest('/dashboard');
        updateDashboardStats(stats);
        updateRecentActivities();
    } catch (error) {
        console.error('Failed to load dashboard data:', error);
    }
}

function updateDashboardStats(stats) {
    document.getElementById('totalCrops').textContent = stats.totalCrops || 0;
    document.getElementById('totalFarmers').textContent = stats.totalFarmers || 0;
    document.getElementById('activeCrops').textContent = stats.activeCrops || 0;
    document.getElementById('harvestedCrops').textContent = stats.harvestedCrops || 0;
}

function updateRecentActivities() {
    const activitiesContainer = document.getElementById('recentActivities');
    const activities = [
        'New crop "Wheat" added by John Smith',
        'Harvest completed for Rice crop (30 acres)',
        'Weather alert: Rain expected tomorrow',
        'New farmer "Robert Davis" registered in Iowa',
        'Crop status updated to "Growing" for Corn',
        'Spinach crop ready for harvest (8 acres)',
        'Planting started for Lettuce by Jennifer Lee',
        'Potatoes harvested successfully (25 acres)',
        'New variety "Winter Wheat" planted',
        'Farmer "Sarah Wilson" updated contact info'
    ];
    
    // Show only the first 6 activities
    activitiesContainer.innerHTML = activities
        .slice(0, 6)
        .map(activity => `<div class="activity-item">${activity}</div>`)
        .join('');
}

// Crops Functions
async function loadCrops() {
    try {
        currentCrops = await apiRequest('/crops');
        displayCrops(currentCrops);
    } catch (error) {
        document.getElementById('cropsGrid').innerHTML = '<p class="error">Failed to load crops</p>';
    }
}

function displayCrops(crops) {
    const cropsGrid = document.getElementById('cropsGrid');
    
    if (crops.length === 0) {
        cropsGrid.innerHTML = '<p class="loading">No crops found. Add your first crop!</p>';
        return;
    }
    
    cropsGrid.innerHTML = crops.map(crop => `
        <div class="crop-card">
            <div class="crop-header">
                <div class="crop-name">${crop.name}</div>
                <div class="crop-status status-${crop.status.toLowerCase().replace(' ', '-')}">${crop.status}</div>
            </div>
            <div class="crop-details">
                <div class="crop-detail">
                    <span><strong>Season:</strong></span>
                    <span>${crop.season}</span>
                </div>
                <div class="crop-detail">
                    <span><strong>Farmer:</strong></span>
                    <span>${crop.farmer}</span>
                </div>
                <div class="crop-detail">
                    <span><strong>Area:</strong></span>
                    <span>${crop.area}</span>
                </div>
                <div class="crop-detail">
                    <span><strong>Planted:</strong></span>
                    <span>${formatDate(crop.plantingDate)}</span>
                </div>
                <div class="crop-detail">
                    <span><strong>Harvest:</strong></span>
                    <span>${formatDate(crop.harvestDate)}</span>
                </div>
            </div>
            <div class="crop-actions">
                <button class="btn btn-secondary btn-small" onclick="editCrop(${crop.id})">
                    <i class="fas fa-edit"></i> Edit
                </button>
                <button class="btn btn-danger btn-small" onclick="deleteCrop(${crop.id})">
                    <i class="fas fa-trash"></i> Delete
                </button>
            </div>
        </div>
    `).join('');
}

async function addCrop(cropData) {
    try {
        await apiRequest('/crops', {
            method: 'POST',
            body: JSON.stringify(cropData)
        });
        loadCrops();
        loadDashboardData();
        showMessage('Crop added successfully!', 'success');
    } catch (error) {
        showMessage('Failed to add crop', 'error');
    }
}

async function updateCrop(id, cropData) {
    try {
        await apiRequest(`/crops/${id}`, {
            method: 'PUT',
            body: JSON.stringify(cropData)
        });
        loadCrops();
        loadDashboardData();
        showMessage('Crop updated successfully!', 'success');
    } catch (error) {
        showMessage('Failed to update crop', 'error');
    }
}

async function deleteCrop(id) {
    if (!confirm('Are you sure you want to delete this crop?')) return;
    
    try {
        await apiRequest(`/crops/${id}`, { method: 'DELETE' });
        loadCrops();
        loadDashboardData();
        showMessage('Crop deleted successfully!', 'success');
    } catch (error) {
        showMessage('Failed to delete crop', 'error');
    }
}

function editCrop(id) {
    const crop = currentCrops.find(c => c.id === id);
    if (!crop) return;
    
    editingCropId = id;
    document.getElementById('cropModalTitle').textContent = 'Edit Crop';
    
    // Fill form with crop data
    document.getElementById('cropName').value = crop.name || '';
    document.getElementById('cropVariety').value = crop.variety || '';
    document.getElementById('cropSeason').value = crop.season || '';
    document.getElementById('plantingDate').value = crop.plantingDate || '';
    document.getElementById('harvestDate').value = crop.harvestDate || '';
    document.getElementById('cropArea').value = crop.area || '';
    document.getElementById('cropFarmer').value = crop.farmer || '';
    document.getElementById('cropStatus').value = crop.status || 'Planted';
    document.getElementById('cropYield').value = crop.expectedYield || '';
    document.getElementById('cropNotes').value = crop.notes || '';
    
    cropModal.style.display = 'block';
}

// Farmers Functions
async function loadFarmers() {
    try {
        currentFarmers = await apiRequest('/farmers');
        displayFarmers(currentFarmers);
    } catch (error) {
        document.getElementById('farmersGrid').innerHTML = '<p class="error">Failed to load farmers</p>';
    }
}

function displayFarmers(farmers) {
    const farmersGrid = document.getElementById('farmersGrid');
    
    if (farmers.length === 0) {
        farmersGrid.innerHTML = '<p class="loading">No farmers found. Add your first farmer!</p>';
        return;
    }
    
    farmersGrid.innerHTML = farmers.map(farmer => `
        <div class="farmer-card">
            <div class="farmer-name">${farmer.name}</div>
            <div class="farmer-details">
                <div class="farmer-detail">
                    <i class="fas fa-envelope"></i>
                    <span>${farmer.email}</span>
                </div>
                <div class="farmer-detail">
                    <i class="fas fa-phone"></i>
                    <span>${farmer.phone}</span>
                </div>
                <div class="farmer-detail">
                    <i class="fas fa-map-marker-alt"></i>
                    <span>${farmer.location}</span>
                </div>
                <div class="farmer-detail">
                    <i class="fas fa-chart-area"></i>
                    <span>${farmer.totalArea}</span>
                </div>
            </div>
        </div>
    `).join('');
}

async function addFarmer(farmerData) {
    try {
        await apiRequest('/farmers', {
            method: 'POST',
            body: JSON.stringify(farmerData)
        });
        loadFarmers();
        loadDashboardData();
        showMessage('Farmer added successfully!', 'success');
    } catch (error) {
        showMessage('Failed to add farmer', 'error');
    }
}

// Weather Functions
async function loadWeather() {
    try {
        const weather = await apiRequest('/weather');
        displayWeather(weather);
    } catch (error) {
        document.getElementById('currentWeather').innerHTML = '<p class="error">Failed to load weather data</p>';
    }
}

function displayWeather(weather) {
    const currentWeatherDiv = document.getElementById('currentWeather');
    const forecastGrid = document.getElementById('forecastGrid');
    
    currentWeatherDiv.innerHTML = `
        <div class="weather-location">${weather.location}</div>
        <div class="weather-temp">${weather.temperature}°C</div>
        <div class="weather-condition">${weather.condition}</div>
        <div class="weather-details">
            <div class="weather-detail">
                <i class="fas fa-tint"></i>
                <span>Humidity: ${weather.humidity}%</span>
            </div>
            <div class="weather-detail">
                <i class="fas fa-wind"></i>
                <span>Wind: ${weather.windSpeed} km/h</span>
            </div>
        </div>
    `;
    
    forecastGrid.innerHTML = weather.forecast.map(day => `
        <div class="forecast-item">
            <div class="forecast-day">${day.day}</div>
            <div class="forecast-condition">${day.condition}</div>
            <div class="forecast-temp">${day.temp}°C</div>
        </div>
    `).join('');
}

// Modal Functions
function initializeModals() {
    // Add Crop Button
    document.getElementById('addCropBtn').addEventListener('click', () => {
        editingCropId = null;
        document.getElementById('cropModalTitle').textContent = 'Add New Crop';
        cropForm.reset();
        cropModal.style.display = 'block';
    });
    
    // Add Farmer Button
    document.getElementById('addFarmerBtn').addEventListener('click', () => {
        farmerForm.reset();
        farmerModal.style.display = 'block';
    });
    
    // Close buttons
    document.getElementById('closeCropModal').addEventListener('click', () => {
        cropModal.style.display = 'none';
    });
    
    document.getElementById('closeFarmerModal').addEventListener('click', () => {
        farmerModal.style.display = 'none';
    });
    
    // Cancel buttons
    document.getElementById('cancelCrop').addEventListener('click', () => {
        cropModal.style.display = 'none';
    });
    
    document.getElementById('cancelFarmer').addEventListener('click', () => {
        farmerModal.style.display = 'none';
    });
    
    // Form submissions
    cropForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const cropData = {
            name: document.getElementById('cropName').value,
            variety: document.getElementById('cropVariety').value || '',
            season: document.getElementById('cropSeason').value,
            plantingDate: document.getElementById('plantingDate').value,
            harvestDate: document.getElementById('harvestDate').value,
            area: document.getElementById('cropArea').value,
            farmer: document.getElementById('cropFarmer').value,
            status: document.getElementById('cropStatus').value,
            expectedYield: document.getElementById('cropYield').value || '',
            notes: document.getElementById('cropNotes').value || ''
        };
        
        if (editingCropId) {
            await updateCrop(editingCropId, cropData);
        } else {
            await addCrop(cropData);
        }
        
        cropModal.style.display = 'none';
    });
    
    farmerForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const farmerData = {
            name: document.getElementById('farmerName').value,
            email: document.getElementById('farmerEmail').value,
            phone: document.getElementById('farmerPhone').value,
            location: document.getElementById('farmerLocation').value,
            address: document.getElementById('farmerAddress').value || '',
            totalArea: document.getElementById('farmerArea').value,
            experience: document.getElementById('farmerExperience').value || '',
            specialty: document.getElementById('farmerSpecialty').value || '',
            notes: document.getElementById('farmerNotes').value || ''
        };
        
        await addFarmer(farmerData);
        farmerModal.style.display = 'none';
    });
    
    // Close modal when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target === cropModal) {
            cropModal.style.display = 'none';
        }
        if (e.target === farmerModal) {
            farmerModal.style.display = 'none';
        }
    });
}

// Utility Functions
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
}

function showMessage(message, type) {
    // Remove existing messages
    const existingMessages = document.querySelectorAll('.message');
    existingMessages.forEach(msg => msg.remove());
    
    // Create new message
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}`;
    messageDiv.textContent = message;
    
    // Insert at the top of main content
    const main = document.querySelector('.main');
    main.insertBefore(messageDiv, main.firstChild);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        messageDiv.remove();
    }, 5000);
}

async function loadAllData() {
    await Promise.all([
        loadDashboardData(),
        loadCrops(),
        loadFarmers(),
        loadWeather()
    ]);
}