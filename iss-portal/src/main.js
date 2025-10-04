/**
 * ISS Experience Portal - Main Entry Point
 */

import { renderCupola } from './modules/cupola.js';
import { renderLanding } from './modules/landing.js';
import { renderNBL } from './modules/nbl.js';
import { initRouter, ROUTES } from './router.js';
import './styles/main.css';
import { $ } from './utils/dom.js';

// Route handlers
const routes = {
  [ROUTES.HOME]: renderLanding,
  [ROUTES.CUPOLA]: renderCupola,
  [ROUTES.NBL]: renderNBL,
  [ROUTES.DASHBOARD]: () => {
    $('#app').innerHTML = '<div class="container" style="padding: 100px 20px; text-align: center;">📊 Earth Benefits Dashboard - Coming soon...</div>';
  },
  [ROUTES.ABOUT]: () => {
    $('#app').innerHTML = '<div class="container" style="padding: 100px 20px; text-align: center;">ℹ️ About - Coming soon...</div>';
  }
};

// Initialize the application
function init() {
  console.log('🚀 ISS Experience Portal initializing...');

  // Initialize router with route handlers
  initRouter(routes);

  console.log('✅ Application initialized');
}

// Start app when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
