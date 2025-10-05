/**
 * Cupola Vision 360° Module
 * Interactive Earth observation from the ISS cupola
 */

import { EarthScene } from '../3d/earth.js';
import { createButton } from '../components/button.js';
import { createNavbar } from '../components/navbar.js';
import { issTracker } from '../services/iss-tracker.js';
import { POIS, loadEnhancedPOIs } from '../utils/constants.js';
import { $, createElement } from '../utils/dom.js';

let earthScene = null;
let currentPOIs = POIS; // Will be enhanced with NASA data

export function renderCupola() {
  const app = $('#app');

  // Create layout
  app.appendChild(createNavbar());
  app.appendChild(createCupolaContainer());

  // Initialize 3D scene and load enhanced data
  setTimeout(async () => {
    // Load enhanced POIs from NASA data
    currentPOIs = await loadEnhancedPOIs();

    // Initialize scene with enhanced data
    initEarthScene();
  }, 100);
}

function createCupolaContainer() {
  return createElement('div', { className: 'cupola-module' }, [
    // 3D Canvas container
    createElement('div', {
      id: 'earth-scene-container',
      className: 'earth-scene-container'
    }),

    // UI Overlay
    createUIOverlay(),

    // POI Panel
    createPOIPanel()
  ]);
}

function createUIOverlay() {
  return createElement('div', { className: 'cupola-ui-overlay' }, [
    // Header
    createElement('div', { className: 'cupola-header' }, [
      createElement('h1', { className: 'cupola-title' }, [
        createElement('span', { className: 'cupola-icon' }, '👁️'),
        'Cupola Vision 360°'
      ]),
      createElement('p', { className: 'cupola-subtitle' },
        'Experience Earth from the International Space Station'
      )
    ]),

    // Controls panel
    createControlsPanel(),

    // Info card (bottom left)
    createInfoCard()
  ]);
}

function createControlsPanel() {
  return createElement('div', { className: 'cupola-controls' }, [
    createElement('div', { className: 'control-group' }, [
      createElement('label', { className: 'control-label' }, 'View Controls'),
      createElement('div', { className: 'control-buttons' }, [
        createControlButton('🔄', 'Auto Rotate', () => toggleAutoRotate()),
        createControlButton('🎯', 'Reset View', () => resetView()),
        createControlButton('🌍', 'Show ISS', () => toggleISS())
      ])
    ])
  ]);
}

function createControlButton(icon, tooltip, onClick) {
  const button = createElement('button', {
    className: 'btn btn-icon control-btn',
    title: tooltip
  }, [
    createElement('span', { className: 'control-icon' }, icon),
    createElement('span', { className: 'control-text' }, tooltip)
  ]);

  button.addEventListener('click', onClick);
  return button;
}

function createInfoCard() {
  return createElement('div', { className: 'card card-overlay cupola-info-card' }, [
    createElement('div', { className: 'card-overlay-title' }, [
      createElement('span', {}, '🛰️'),
      'Live ISS Status'
    ]),

    // Last update indicator
    createElement('div', {
      id: 'iss-update-indicator',
      className: 'iss-update-indicator'
    }, [
      createElement('div', { className: 'update-dot' }),
      createElement('span', { className: 'update-text' }, 'Connecting...')
    ]),

    createElement('div', { className: 'cupola-stats' }, [
      createElement('div', { className: 'cupola-stat' }, [
        createElement('div', { className: 'cupola-stat-label' }, 'Altitude'),
        createElement('div', {
          id: 'iss-altitude',
          className: 'cupola-stat-value'
        }, '408 km')
      ]),
      createElement('div', { className: 'cupola-stat' }, [
        createElement('div', { className: 'cupola-stat-label' }, 'Speed'),
        createElement('div', {
          id: 'iss-speed',
          className: 'cupola-stat-value'
        }, '27,600 km/h')
      ]),
      createElement('div', { className: 'cupola-stat' }, [
        createElement('div', { className: 'cupola-stat-label' }, 'Location'),
        createElement('div', {
          id: 'iss-location',
          className: 'cupola-stat-value'
        }, 'Loading...')
      ])
    ])
  ]);
}

function createPOIPanel() {
  return createElement('div', { className: 'cupola-poi-panel' }, [
    createElement('h3', { className: 'poi-panel-title' }, 'Points of Interest'),
    createElement('div', {
      id: 'poi-list',
      className: 'poi-list'
    }, currentPOIs.map(poi => createPOIItem(poi)))
  ]);
}

function createPOIItem(poi) {
  const item = createElement('div', { className: 'poi-item' }, [
    createElement('div', { className: 'poi-item-icon' }, poi.icon),
    createElement('div', { className: 'poi-item-content' }, [
      createElement('div', { className: 'poi-item-name' }, poi.name),
      createElement('div', { className: 'poi-item-coords' },
        `${poi.lat}°, ${poi.lng}°`
      )
    ]),
    createButton({
      text: 'View',
      variant: 'secondary',
      size: 'sm',
      onClick: () => focusPOI(poi)
    })
  ]);

  return item;
}

// 3D Scene functions
function initEarthScene() {
  const container = $('#earth-scene-container');
  if (!container) {
    console.error('Earth scene container not found');
    return;
  }

  // Create scene
  earthScene = new EarthScene(container);

  // Setup throttled callback for ISS position updates from animation
  // Update UI every second instead of every frame for performance
  let lastUpdateTime = 0;
  earthScene.onISSPositionUpdate = (lat, lng) => {
    const now = Date.now();
    if (now - lastUpdateTime < 1000) return; // Throttle to 1 second
    lastUpdateTime = now;

    // Update info card with current animated position
    const position = {
      latitude: lat,
      longitude: lng,
      altitude: 408, // ISS average altitude
      velocity: 7.66 // ISS average speed km/s
    };
    updateInfoCard(position);
  };

  // Add ISS orbit
  earthScene.createISSOrbit(408);

  // Add POIs (now using enhanced data with NASA images and descriptions)
  currentPOIs.forEach(poi => {
    earthScene.addPOI(poi.name, poi.lat, poi.lng, getColorForPOI(poi.type));
  });

  console.log(`✅ Earth scene initialized with ${currentPOIs.length} POIs`);

  // Setup ISS tracker listeners
  setupISSTracking();
}

/**
 * Setup ISS tracking with real-time data updates
 */
function setupISSTracking() {
  // Listen for ISS position updates
  issTracker.on('iss-position', (position) => {
    if (earthScene) {
      // ⚠️ DISABLED: Let the animation handle ISS position instead of tracker
      // The tracker updates every 5 seconds which interrupts smooth orbital animation
      // earthScene.updateISSPosition(position.latitude, position.longitude);

      // Update info card with tracker data for reference (not used for 3D position)
      // updateInfoCard(position);

      // Update last update indicator
      updateLastUpdateIndicator();

      // Update lighting based on day/night
      const isDay = issTracker.isInSunlight(position.latitude, position.longitude);
      earthScene.updateLighting(isDay);

      console.log('📍 ISS tracker data (not used for animation):', position);
    }
  });

  // Listen for EONET events (natural disasters, etc.)
  issTracker.on('eonet-events', (events) => {
    if (earthScene) {
      // Add dynamic POIs for active events
      events.forEach(event => {
        const [lng, lat] = event.coordinates;
        const color = getColorForCategory(event.category);
        earthScene.addPOI(event.title, lat, lng, color);
      });

      console.log('⚠️ EONET events added:', events.length);
    }
  });

  // Listen for EPIC images
  issTracker.on('epic-images', (images) => {
    if (earthScene && images.length > 0) {
      // Use the latest image as Earth texture
      const latestImage = images[0];
      // Note: You'll need to provide the full image URL
      // earthScene.loadEarthTexture(imageUrl);

      console.log('🌍 EPIC images received:', images.length);
    }
  });

  // Start tracking (can be commented out until you provide data)
  // ⚠️ DISABLED: Using animated orbit instead of external tracker updates
  // issTracker.startTracking(5000); // Update every 5 seconds

  // Update the "time since update" every second
  setInterval(updateLastUpdateIndicator, 1000);
}

/**
 * Update the "last update" indicator in the UI
 */
function updateLastUpdateIndicator() {
  const indicatorEl = document.querySelector('#iss-update-indicator .update-text');
  const dotEl = document.querySelector('#iss-update-indicator .update-dot');

  if (!indicatorEl || !dotEl) return;

  const timeSince = issTracker.getTimeSinceUpdate();
  indicatorEl.textContent = `Updated ${timeSince}`;

  // Add pulse animation when just updated
  if (timeSince === 'Just now') {
    dotEl.classList.add('pulse');
    setTimeout(() => dotEl.classList.remove('pulse'), 1000);
  }
}

/**
 * Update info card with latest ISS data
 */
function updateInfoCard(position) {
  const altitudeEl = document.querySelector('#iss-altitude');
  const speedEl = document.querySelector('#iss-speed');
  const locationEl = document.querySelector('#iss-location');

  const locationName = issTracker.getLocationName(position.latitude, position.longitude);

  if (altitudeEl) {
    altitudeEl.textContent = `${position.altitude.toFixed(1)} km`;
  }

  if (speedEl) {
    speedEl.textContent = `${Math.round(position.velocity).toLocaleString()} km/h`;
  }

  if (locationEl) {
    locationEl.textContent = `Over ${locationName}`;
  }

  console.log('📊 ISS Info updated:', {
    lat: position.latitude.toFixed(2),
    lng: position.longitude.toFixed(2),
    location: locationName
  });
}

function getColorForCategory(category) {
  const colors = {
    'Wildfires': 0xEF4444,
    'Severe Storms': 0xF59E0B,
    'Volcanoes': 0xDC2626,
    'Sea and Lake Ice': 0x3B82F6,
    'Drought': 0x92400E
  };
  return colors[category] || 0xF59E0B;
}

function getColorForPOI(type) {
  const colors = {
    'natural-phenomenon': 0x10B981,
    'geographical': 0xF59E0B,
    'weather': 0xEF4444,
    'urban': 0x8B5CF6
  };
  return colors[type] || 0x4A90E2;
}

function toggleAutoRotate() {
  if (earthScene && earthScene.controls) {
    earthScene.controls.autoRotate = !earthScene.controls.autoRotate;
    console.log('Auto rotate:', earthScene.controls.autoRotate);
  }
}

function resetView() {
  if (earthScene && earthScene.camera) {
    earthScene.camera.position.set(0, 0, 3);
    earthScene.controls.target.set(0, 0, 0);
    earthScene.controls.update();
    console.log('View reset');
  }
}

function toggleISS() {
  if (earthScene && earthScene.issOrbit) {
    earthScene.issOrbit.visible = !earthScene.issOrbit.visible;
    if (earthScene.issModel) {
      earthScene.issModel.visible = !earthScene.issModel.visible;
    }
    console.log('ISS visibility:', earthScene.issOrbit.visible);
  }
}

function focusPOI(poi) {
  console.log('Focusing on POI:', poi.name);

  // Convert lat/lng to 3D camera position
  if (earthScene && earthScene.camera) {
    const phi = (90 - poi.lat) * (Math.PI / 180);
    const theta = (poi.lng + 180) * (Math.PI / 180);
    const distance = 2.5;

    const x = -distance * Math.sin(phi) * Math.cos(theta);
    const y = distance * Math.cos(phi);
    const z = distance * Math.sin(phi) * Math.sin(theta);

    // Smoothly move camera (simple version, can be enhanced with GSAP)
    earthScene.controls.autoRotate = false;
    earthScene.camera.position.set(x, y, z);
    earthScene.controls.target.set(0, 0, 0);
    earthScene.controls.update();
  }
}

// Cleanup on route change
export function cleanupCupola() {
  // Stop ISS tracking
  issTracker.stopTracking();

  // Dispose 3D scene
  if (earthScene) {
    earthScene.dispose();
    earthScene = null;
  }

  console.log('🧹 Cupola module cleaned up');
}
