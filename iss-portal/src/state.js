/**
 * State Management
 * Simple observable state without dependencies
 */

class State {
  constructor(initialState = {}) {
    this.state = initialState;
    this.listeners = [];
  }

  /**
   * Get current state
   * @returns {Object} Current state
   */
  get() {
    return this.state;
  }

  /**
   * Set state (merge with existing)
   * @param {Object} newState - New state to merge
   */
  set(newState) {
    this.state = { ...this.state, ...newState };
    this.notify();
  }

  /**
   * Subscribe to state changes
   * @param {Function} listener - Callback when state changes
   * @returns {Function} Unsubscribe function
   */
  subscribe(listener) {
    this.listeners.push(listener);

    // Return unsubscribe function
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  /**
   * Notify all listeners of state change
   */
  notify() {
    this.listeners.forEach(listener => listener(this.state));
  }
}

// Create global state instance
export const state = new State({
  currentModule: null,
  issPosition: null,
  loading: false,
  error: null,
  userData: {
    completedMissions: [],
    achievements: []
  },
  settings: {
    volume: 0.5,
    quality: 'high',
    showTutorial: true
  }
});
