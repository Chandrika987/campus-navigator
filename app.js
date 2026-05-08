// App state
let currentFilter = 'All';

// SRKR Campus Coordinate Center (Bhimavaram)
const SRKR_CENTER = [16.5445, 81.4958]; 

// Detailed Campus Data organized and with icons matching their respective block names
const campusData = {
    'Admin': { id: 'ADM', name: 'Administrative block', category: 'Academic', lat: 16.54315, lng: 81.49635, icon: 'briefcase', color: '#8b5cf6', details: 'Principal office, accounts, and administration.' },
    'Basketball Court': { id: 'BB', name: 'Basketball Court', category: 'Sports', lat: 16.5456, lng: 81.4968, icon: 'dribbble', color: '#10b981', details: 'Basketball court for students.' },
    'Cafeteria': { id: 'CAFE2', name: 'Cafeteria', category: 'Food', lat: 16.5456, lng: 81.4959, icon: 'coffee', color: '#f59e0b', details: 'Main cafeteria serving meals and snacks.' },
    'Central Library': { id: 'LIB', name: 'Central Library', category: 'Academic', lat: 16.54345, lng: 81.49585, icon: 'book', color: '#ec4899', details: 'Temporarily closed' },
    'CIVIL': { id: 'CIV', name: 'Civil Engineering', category: 'Academic', lat: 16.5451, lng: 81.4962, icon: 'hard-hat', color: '#64748b', details: 'Civil Engineering Department labs and classrooms.' },
    'College Canteen': { id: 'CAN', name: 'College Canteen', category: 'Food', lat: 16.5454, lng: 81.4957, icon: 'utensils', color: '#f59e0b', details: 'Student canteen for quick bites.' },
    'CSE Block': { id: 'CSE', name: 'Computer Sciences & Engineering', category: 'Academic', lat: 16.5434, lng: 81.4955, icon: 'monitor', color: '#3b82f6', details: 'Computer Science & Engineering.' },
    'Cycle Parking': { id: 'CP', name: 'Cycle Parking', category: 'Academic', lat: 16.5442, lng: 81.4964, icon: 'bike', color: '#6366f1', details: 'Cycle Parking for students.' },
    'D Block': { id: 'D', name: 'D Block', category: 'Academic', lat: 16.54390, lng: 81.49495, icon: 'building', color: '#0ea5e9', details: 'Academic block' },
    'E Block': { id: 'E', name: 'E Block', category: 'Academic', lat: 16.54415, lng: 81.49495, icon: 'building', color: '#f97316', details: 'Academic block' },
    'ECE Block': { id: 'ECE', name: 'Electronics & Communications', category: 'Academic', lat: 16.5437, lng: 81.4968, icon: 'cpu', color: '#10b981', details: 'Electronics and Communication Engineering.' },
    'EEE Block': { id: 'EEE', name: 'SRKR EEE Department', category: 'Academic', lat: 16.5439, lng: 81.4950, icon: 'zap', color: '#eab308', details: 'Electrical and Electronics Engineering.' },
    'F Block': { id: 'F', name: 'F Block', category: 'Academic', lat: 16.54445, lng: 81.49495, icon: 'building', color: '#8b5cf6', details: 'Large academic block' },
    'G Block': { id: 'G', name: 'G Block', category: 'Academic', lat: 16.54475, lng: 81.49495, icon: 'building', color: '#10b981', details: 'Academic block' },
    'Ganesh Temple': { id: 'TMP', name: 'Ganesh Temple', category: 'Academic', lat: 16.5430, lng: 81.4953, icon: 'bell', color: '#f97316', details: 'Campus deity temple.' },
    'Ground': { id: 'GRD', name: 'Ground', category: 'Sports', lat: 16.5450, lng: 81.4968, icon: 'trophy', color: '#10b981', details: 'Main sports ground for cricket, football, etc.' },
    'H Block': { id: 'H', name: 'H Block', category: 'Academic', lat: 16.54495, lng: 81.49495, icon: 'building', color: '#eab308', details: 'Academic block' },
    'IT Block': { id: 'IT', name: 'Dept of IT', category: 'Academic', lat: 16.5432, lng: 81.4967, icon: 'laptop', color: '#0ea5e9', details: 'Information Technology Department.' },
    'J Block': { id: 'J', name: 'J Block', category: 'Academic', lat: 16.54530, lng: 81.49485, icon: 'building', color: '#3b82f6', details: 'Academic block' },
    'Mechanical Block': { id: 'MECH', name: 'Mechanical Block', category: 'Academic', lat: 16.54395, lng: 81.49585, icon: 'wrench', color: '#64748b', details: 'Department of Mechanical Engineering.' },
    'N Block': { id: 'N', name: 'N Block', category: 'Academic', lat: 16.5443, lng: 81.4960, icon: 'building', color: '#ef4444', details: 'Core academic block.' },
    'Nescafe': { id: 'NES', name: 'Nescafe Coffee Shop', category: 'Food', lat: 16.5453, lng: 81.4965, icon: 'coffee', color: '#9ca3af', details: 'Temporarily closed' },
    'Physics Dept': { id: 'PHY', name: 'Physics and Chemistry Dept', category: 'Academic', lat: 16.5460, lng: 81.4966, icon: 'flask-conical', color: '#ef4444', details: 'Physics and Chemistry laboratories and classes.' },
    'S Block': { id: 'S', name: 'S Block', category: 'Academic', lat: 16.5452, lng: 81.4966, icon: 'building', color: '#db2777', details: 'Academic departments and classrooms.' },
    'SBI': { id: 'SBI', name: 'State Bank of India', category: 'Academic', lat: 16.5426, lng: 81.4965, icon: 'landmark', color: '#0284c7', details: 'On-campus bank branch and ATM.' },
    'Silver Jubliee': { id: 'SJB', name: 'Silver Jubilee Block', category: 'Academic', lat: 16.5442, lng: 81.4963, icon: 'award', color: '#64748b', details: 'Special block inaugurated for silver jubilee.' },
    'SR CITI': { id: 'CITI', name: 'SR CITI OFFICE', category: 'Academic', lat: 16.5435, lng: 81.4942, icon: 'building', color: '#6366f1', details: 'City Office block.' },
    'SRKR CAFE': { id: 'CAFE', name: 'SRKR Cafeteria', category: 'Food', lat: 16.5463, lng: 81.4955, icon: 'coffee', color: '#f59e0b', details: 'Main cafeteria serving meals and snacks.' },
    'SRKR POND': { id: 'POND', name: 'SRKR Pond', category: 'Sports', lat: 16.5463, lng: 81.4968, icon: 'droplets', color: '#0ea5e9', details: 'Scenic campus pond area.' },
    'WET Center': { id: 'WET', name: 'WET Center', category: 'Academic', lat: 16.5451, lng: 81.4956, icon: 'flask-conical', color: '#8b5cf6', details: 'Water & Environment Technology Center.' },
    'Z Block': { id: 'Z', name: 'Z Block', category: 'Academic', lat: 16.5428, lng: 81.4969, icon: 'building', color: '#f43f5e', details: 'First year classrooms and science labs.' }
};

// DOM Elements
const searchInput = document.getElementById('searchInput');
const clearSearchBtn = document.getElementById('clearSearch');
const emptyState = document.getElementById('emptyState');
const resultCard = document.getElementById('resultCard');
const notFound = document.getElementById('notFound');
const legendList = document.getElementById('legendList');
const filterBtns = document.querySelectorAll('.filter-btn');
const toast = document.getElementById('toast');
const toastMsg = document.getElementById('toastMsg');

// UI Update Elements
const resultBlockBadge = document.getElementById('resultBlockBadge');
const resultRoomName = document.getElementById('resultRoomName');
const resultBlockName = document.getElementById('resultBlockName');
const resultFloorInfo = document.getElementById('resultFloorInfo');
const navButton = document.getElementById('navButton');

// Map variables
let map;
let markers = {};
let currentLayer;

const MAP_LAYER_URL = 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';

// Initialize App
function init() {
    initLeafletMap();
    generateLegend();
    setupEventListeners();
    
    // Create icons after DOM load
    setTimeout(() => lucide.createIcons(), 100);
}

// Map Initialization
function initLeafletMap() {
    map = L.map('map', {
        zoomControl: false // Move to bottom right
    }).setView(SRKR_CENTER, 17);

    // Zoom control at bottom right
    L.control.zoom({ position: 'bottomright' }).addTo(map);

    // Add bright map layer identical to the standard Leaflet interface shown in the screenshot
    currentLayer = L.tileLayer(MAP_LAYER_URL, {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 20
    }).addTo(map);

    // Plot all markers
    plotMarkers();
}

// Dynamic stylesheet injection for beautiful tooltips on map partitions
const styleId = document.createElement('style');
styleId.innerHTML = `
    .transparent-tooltip {
        background: transparent;
        border: none;
        box-shadow: none;
    }
`;
document.head.appendChild(styleId);

function plotMarkers() {
    // Clear existing
    Object.values(markers).forEach(m => map.removeLayer(m));
    markers = {};

    Object.entries(campusData).forEach(([key, d]) => {
        // Generate perfect pin markers that lock accurately to zoom scaling via [16, 40] anchor and a bottom CSS triangle tip
        const iconHtml = `
            <div style="display:flex; flex-direction:column; align-items:center;">
                <div class="custom-marker" style="background-color: ${d.color}; width: 32px; height: 32px; display: flex; align-items: center; justify-content: center; border: 2px solid #fff; border-radius: 50%; box-shadow: 0 4px 6px rgba(0,0,0,0.3);">
                    <i data-lucide="${d.icon}" style="width: 16px; height: 16px; color: white;"></i>
                </div>
                <div style="width: 0; height: 0; border-left: 6px solid transparent; border-right: 6px solid transparent; border-top: 8px solid ${d.color}; margin-top: -2px;"></div>
            </div>
        `;

        const customIcon = L.divIcon({
            html: iconHtml,
            className: 'marker-icon', // empty class ensures default margins don't apply
            iconSize: [32, 40],
            iconAnchor: [16, 40],     // Perfectly anchor the bottom tip to lat/lng
            popupAnchor: [0, -40]     // Popups will emerge securely from above the balloon
        });

        const marker = L.marker([d.lat, d.lng], { icon: customIcon })
            .bindPopup(`<strong style="font-size:1.1em; color:${d.color};">${d.name}</strong><br><span style="opacity:0.8;">${d.category}</span>`)
            .addTo(map);

        // Natively name the large unlabeled gray map structure directly by rendering permanent text tooltips directly below their dropping pins.
        if (d.id === 'MECH' || d.id === 'LIB') {
            marker.bindTooltip(
                `<div style="font-weight: 800; font-size:0.95rem; color: ${d.color}; text-shadow: 1px 1px 3px rgba(255,255,255,0.9), -1px -1px 3px rgba(255,255,255,0.9); text-align: center; line-height: 1.1;">
                    ${d.name.split(' ').join('<br>')}
                </div>`, 
                { direction: 'bottom', permanent: true, className: 'transparent-tooltip', offset: [0, 5] }
            );
        }

        marker.on('click', () => {
            searchInput.value = '';
            showResult(d);
            showToast(`${d.name} Selected`);
        });

        markers[key] = marker;
    });

    // Apply lucide to dynamic content
    setTimeout(() => lucide.createIcons(), 50);
}

// Generate Legend UI
function generateLegend() {
    legendList.innerHTML = '';
    
    Object.values(campusData).forEach(block => {
        // Filtering
        if(currentFilter !== 'All' && block.category !== currentFilter) return;

        const li = document.createElement('li');
        li.className = 'legend-item';
        li.innerHTML = `
            <div class="legend-icon-container" style="background-color: ${block.color}">
                <i data-lucide="${block.icon}"></i>
            </div>
            <div class="legend-info">
                <span class="legend-title">${block.name}</span>
                <span class="legend-type">${block.category}</span>
            </div>
        `;
        li.addEventListener('click', () => {
            showResult(block);
            focusBlockOnMap(block);
        });
        legendList.appendChild(li);
    });
    
    lucide.createIcons();
}

// Search Logic
function handleSearch(query) {
    query = query.trim().toLowerCase();
    
    if (!query) {
        resetUI();
        return;
    }
    
    clearSearchBtn.classList.remove('hidden');
    
    // Find closest match
    let foundBlock = null;
    for (const d of Object.values(campusData)) {
        if (d.name.toLowerCase().includes(query) || d.id.toLowerCase() === query) {
            foundBlock = d;
            break; // take first match
        }
    }

    if (foundBlock) {
        showResult(foundBlock);
        // We can optionally auto-focus, but waiting for 'Show on Map' is cleaner
    } else {
        showNotFound();
    }
}

function showResult(block) {
    emptyState.classList.add('hidden');
    notFound.classList.add('hidden');
    resultCard.classList.remove('hidden');
    
    resultRoomName.textContent = block.name;
    resultBlockBadge.innerHTML = `<i data-lucide="${block.icon}"></i>`;
    resultBlockBadge.style.backgroundColor = block.color;
    resultBlockName.textContent = block.category;
    resultFloorInfo.textContent = block.details;
    
    lucide.createIcons();
    
    navButton.onclick = () => {
        focusBlockOnMap(block);
    };
}

function showNotFound() {
    emptyState.classList.add('hidden');
    resultCard.classList.add('hidden');
    notFound.classList.remove('hidden');
}

function resetUI() {
    searchInput.value = '';
    clearSearchBtn.classList.add('hidden');
    emptyState.classList.remove('hidden');
    resultCard.classList.add('hidden');
    notFound.classList.add('hidden');
    map.closePopup();
}

// Navigate map
function focusBlockOnMap(block) {
    // Zoom in beautifully
    map.flyTo([block.lat, block.lng], 19, {
        animate: true,
        duration: 1.5
    });

    // Make marker pulse and popup
    const markerKey = Object.keys(campusData).find(k => campusData[k].id === block.id);
    if(markerKey && markers[markerKey]) {
        markers[markerKey].openPopup();
    }
    
    showToast(`Navigating to ${block.name}`);
}

// Event Listeners
function setupEventListeners() {
    // Search
    let timeout = null;
    searchInput.addEventListener('input', (e) => {
        clearTimeout(timeout);
        timeout = setTimeout(() => handleSearch(e.target.value), 300);
    });
    
    clearSearchBtn.addEventListener('click', resetUI);
    
    // Category Filters
    filterBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Update active state
            filterBtns.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            
            currentFilter = e.target.getAttribute('data-filter');
            generateLegend();
            showToast(`Filtering by ${currentFilter}`);
        });
    });
}

// Toast Notification
let toastTimeout;
function showToast(msg) {
    toastMsg.textContent = msg;
    toast.classList.add('show');
    
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Start
init();
