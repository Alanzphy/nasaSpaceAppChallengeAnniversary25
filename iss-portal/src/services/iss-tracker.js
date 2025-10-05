/**
 * ISS Tracker Service
 * Fetches and manages real-time ISS and Earth observation data
 */

import { API } from '../utils/constants.js';

class ISSTrackerService {
  constructor() {
    this.issPosition = null;
    this.historicalData = []; // For local ISS data
    this.epicImages = [];
    this.eonetEvents = [];
    this.listeners = new Map();
    this.updateInterval = null;
    this.lastUpdateTime = null;
    this.useRealTimeAPI = true; // Toggle between local and real-time
  }

  /**
   * Subscribe to data updates
   * @param {string} event - Event name: 'iss-position', 'epic-images', 'eonet-events'
   * @param {Function} callback - Callback function
   */
  on(event, callback) {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, []);
    }
    this.listeners.get(event).push(callback);
  }

  /**
   * Emit event to all listeners
   */
  emit(event, data) {
    if (this.listeners.has(event)) {
      this.listeners.get(event).forEach(callback => callback(data));
    }
  }

  /**
   * Start automatic updates
   * @param {number} interval - Update interval in milliseconds (default: 5000)
   */
  startTracking(interval = 5000) {
    console.log('🛰️ ISS Tracker started');

    // Load historical data first
    this.loadLocalData();

    // Initial fetch
    this.fetchISSPosition();

    // Set up periodic updates
    this.updateInterval = setInterval(() => {
      this.fetchISSPosition();
    }, interval);
  }

  /**
   * Load local ISS data from /public/data/iss-coordinates.json
   */
  async loadLocalData() {
    try {
      const response = await fetch('/data/iss-coordinates.json');
      if (!response.ok) {
        console.warn('⚠️ No local ISS data found, will use API only');
        return;
      }

      this.historicalData = await response.json();
      console.log(`📊 Loaded ${this.historicalData.length} historical ISS positions`);

      // If real-time API is disabled, use the most recent local data
      if (!this.useRealTimeAPI && this.historicalData.length > 0) {
        const latest = this.historicalData[this.historicalData.length - 1];
        this.setISSPosition(latest);
      }
    } catch (error) {
      console.warn('⚠️ Could not load local ISS data:', error.message);
    }
  }

  /**
   * Stop automatic updates
   */
  stopTracking() {
    if (this.updateInterval) {
      clearInterval(this.updateInterval);
      this.updateInterval = null;
      console.log('🛰️ ISS Tracker stopped');
    }
  }

  /**
   * Fetch current ISS position from real-time API
   * Uses wheretheiss.at API (no API key required, updates every 5 seconds)
   * Falls back to local data if API fails
   */
  async fetchISSPosition() {
    // If real-time is disabled, use local data
    if (!this.useRealTimeAPI) {
      console.log('📊 Using local ISS data (real-time API disabled)');
      return this.issPosition;
    }

    try {
      // Use wheretheiss.at API - free, no key needed, updates every ~5 seconds
      const response = await fetch('https://api.wheretheiss.at/v1/satellites/25544');

      if (!response.ok) {
        throw new Error(`API error: ${response.status}`);
      }

      const data = await response.json();

      // Process data
      this.issPosition = {
        latitude: parseFloat(data.latitude),
        longitude: parseFloat(data.longitude),
        timestamp: data.timestamp * 1000, // Convert to milliseconds
        altitude: parseFloat(data.altitude), // km
        velocity: parseFloat(data.velocity) // km/h
      };

      this.lastUpdateTime = Date.now();

      // Emit update event
      this.emit('iss-position', this.issPosition);

      console.log('📍 ISS Position updated:', {
        lat: this.issPosition.latitude.toFixed(2),
        lng: this.issPosition.longitude.toFixed(2),
        alt: this.issPosition.altitude.toFixed(1) + ' km',
        vel: this.issPosition.velocity.toFixed(0) + ' km/h'
      });

      return this.issPosition;
    } catch (error) {
      console.error('❌ Error fetching ISS position from API:', error.message);

      // Fallback to local data if available
      if (this.historicalData.length > 0) {
        console.log('🔄 Falling back to local ISS data');
        const latest = this.historicalData[this.historicalData.length - 1];
        this.setISSPosition(latest);
        return this.issPosition;
      }

      return null;
    }
  }

  /**
   * Set ISS position manually (for when you provide the data)
   * @param {Object} position - { latitude, longitude, timestamp, altitude?, velocity? }
   */
  setISSPosition(position) {
    this.issPosition = {
      latitude: parseFloat(position.latitude),
      longitude: parseFloat(position.longitude),
      timestamp: position.timestamp || Date.now(),
      altitude: position.altitude || 408,
      velocity: position.velocity || 27600
    };

    this.lastUpdateTime = Date.now();
    this.emit('iss-position', this.issPosition);
    console.log('📍 ISS Position set manually:', this.issPosition);
  }

  /**
   * Toggle between real-time API and local data
   * @param {boolean} useRealTime - true for API, false for local data
   */
  toggleDataSource(useRealTime = true) {
    this.useRealTimeAPI = useRealTime;
    console.log(`🔄 Data source: ${useRealTime ? 'Real-time API' : 'Local data'}`);

    if (!useRealTime && this.historicalData.length > 0) {
      const latest = this.historicalData[this.historicalData.length - 1];
      this.setISSPosition(latest);
    }
  }

  /**
   * Get time since last update (for UI display)
   * @returns {string} - Human readable time string
   */
  getTimeSinceUpdate() {
    if (!this.lastUpdateTime) return 'Never';

    const seconds = Math.floor((Date.now() - this.lastUpdateTime) / 1000);

    if (seconds < 10) return 'Just now';
    if (seconds < 60) return `${seconds} seconds ago`;
    if (seconds < 3600) return `${Math.floor(seconds / 60)} minutes ago`;

    return `${Math.floor(seconds / 3600)} hours ago`;
  }

  /**
   * Get historical data for trajectory visualization
   * @returns {Array} - Array of position objects
   */
  getHistoricalData() {
    return this.historicalData;
  }

  /**
   * Fetch NASA EPIC images
   * READY FOR YOUR DATA: Pass array of image objects
   */
  async fetchEPICImages(date = 'latest') {
    try {
      // TODO: Replace with your actual fetch logic
      const url = date === 'latest'
        ? `${API.NASA_EPIC}?api_key=${API.NASA_API_KEY}`
        : `${API.NASA_EPIC}/date/${date}?api_key=${API.NASA_API_KEY}`;

      const response = await fetch(url);
      const data = await response.json();

      this.epicImages = data.map(img => ({
        identifier: img.identifier,
        caption: img.caption,
        image: img.image,
        date: img.date,
        coords: img.centroid_coordinates
      }));

      this.emit('epic-images', this.epicImages);

      console.log('🌍 EPIC Images loaded:', this.epicImages.length);

      return this.epicImages;
    } catch (error) {
      console.error('Error fetching EPIC images:', error);
      return [];
    }
  }

  /**
   * Set EPIC images manually (for when you provide the data)
   * @param {Array} images - Array of image objects
   */
  setEPICImages(images) {
    this.epicImages = images;
    this.emit('epic-images', this.epicImages);
    console.log('🌍 EPIC Images set manually:', images.length);
  }

  /**
   * Fetch EONET natural events
   * READY FOR YOUR DATA: Pass array of event objects
   */
  async fetchEONETEvents(limit = 10) {
    try {
      // TODO: Replace with your actual fetch logic
      const response = await fetch(`${API.EONET_EVENTS}?limit=${limit}&status=open`);
      const data = await response.json();

      this.eonetEvents = data.events.map(event => ({
        id: event.id,
        title: event.title,
        description: event.description,
        category: event.categories[0]?.title || 'Unknown',
        date: event.geometry[0]?.date,
        coordinates: event.geometry[0]?.coordinates || [0, 0],
        link: event.link
      }));

      this.emit('eonet-events', this.eonetEvents);

      console.log('⚠️ EONET Events loaded:', this.eonetEvents.length);

      return this.eonetEvents;
    } catch (error) {
      console.error('Error fetching EONET events:', error);
      return [];
    }
  }

  /**
   * Set EONET events manually (for when you provide the data)
   * @param {Array} events - Array of event objects
   */
  setEONETEvents(events) {
    this.eonetEvents = events;
    this.emit('eonet-events', this.eonetEvents);
    console.log('⚠️ EONET Events set manually:', events.length);
  }

  /**
   * Get current location name from coordinates
   * @param {number} lat - Latitude
   * @param {number} lng - Longitude
   */
  getLocationName(lat, lng) {
    // Simple logic - can be enhanced with reverse geocoding API
    if (lat > 66.5) return 'Arctic Ocean';
    if (lat < -66.5) return 'Antarctica';

    // Check major oceans/continents (simplified)
    if (lng > -30 && lng < 60 && lat > -40 && lat < 40) return 'Africa';
    if (lng > 60 && lng < 150 && lat > -10 && lat < 70) return 'Asia';
    if (lng > -170 && lng < -30 && lat > -60 && lat < 70) return 'Americas';
    if (lng > -20 && lng < 40 && lat > 35 && lat < 70) return 'Europe';
    if (lng > 110 && lng < 180 && lat > -50 && lat < -10) return 'Australia';

    return 'Ocean';
  }

  /**
   * Calculate if ISS is in sunlight or shadow
   * @param {number} lat - Latitude
   * @param {number} lng - Longitude
   */
  isInSunlight(lat, lng) {
    const now = new Date();
    const hour = now.getUTCHours();

    // Simplified day/night calculation
    // In reality, this should account for Earth's tilt, season, etc.
    const localHour = (hour + (lng / 15)) % 24;

    return localHour >= 6 && localHour < 18;
  }

  /**
   * Get all current data
   */
  getCurrentData() {
    return {
      issPosition: this.issPosition,
      epicImages: this.epicImages,
      eonetEvents: this.eonetEvents
    };
  }
}

// Create singleton instance
export const issTracker = new ISSTrackerService();
