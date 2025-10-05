/**
 * ISS Experience Portal - Main Entry Point
 */

import { renderCupola } from './modules/cupola.js';
import { cleanupLanding, renderLanding } from './modules/landing.js';
import { renderNBL } from './modules/nbl.js';
import { router, ROUTES } from './router.js';
import './styles/main.css';
import { $ } from './utils/dom.js';

// Initialize the application
function init() {
  console.log('🚀 ISS Experience Portal initializing...');

  // Register routes with their handlers and cleanup functions
  router.on(ROUTES.HOME, renderLanding, cleanupLanding);
  router.on(ROUTES.CUPOLA, renderCupola);
  router.on(ROUTES.NBL, renderNBL);
  router.on(ROUTES.DASHBOARD, () => {
    $('#app').innerHTML = '<div class="container" style="padding: 100px 20px; text-align: center;">📊 Earth Benefits Dashboard - Coming soon...</div>';
  });
  router.on(ROUTES.ABOUT, () => {
    $('#app').innerHTML = '<div class="container" style="padding: 100px 20px; text-align: center;">ℹ️ About - Coming soon...</div>';
  });

  // Initialize router
  router.init();

  console.log('✅ Application initialized');
}

// Start app when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
