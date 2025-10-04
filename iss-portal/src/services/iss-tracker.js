/**
 * ISS Tracker Service
 * Fetches and manages real-time ISS and Earth observation data
 */

import { API } from '../utils/constants.js';

class ISSTrackerService {
  constructor() {
    this.issPosition = null;
    this.epicImages = [];
    this.eonetEvents = [];
    this.listeners = new Map();
    this.updateInterval = null;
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

    // Initial fetch
    this.fetchISSPosition();

    // Set up periodic updates
    this.updateInterval = setInterval(() => {
      this.fetchISSPosition();
    }, interval);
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
   * Fetch current ISS position
   * READY FOR YOUR DATA: Pass position object { latitude, longitude, timestamp }
   */
  async fetchISSPosition() {
    try {
      // TODO: Replace with your actual fetch logic
      const response = await fetch(API.ISS_POSITION);
      const data = await response.json();

      // Process data
      this.issPosition = {
        latitude: parseFloat(data.iss_position.latitude),
        longitude: parseFloat(data.iss_position.longitude),
        timestamp: data.timestamp,
        altitude: 408, // km - can be dynamic later
        velocity: 27600 // km/h
      };

      // Emit update event
      this.emit('iss-position', this.issPosition);

      console.log('📍 ISS Position updated:', this.issPosition);

      return this.issPosition;
    } catch (error) {
      console.error('Error fetching ISS position:', error);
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

    this.emit('iss-position', this.issPosition);
    console.log('📍 ISS Position set manually:', this.issPosition);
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
