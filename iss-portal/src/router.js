/**
 * Simple SPA Router
 * No dependencies, uses History API
 */

class Router {
  constructor() {
    this.routes = {};
    this.cleanupHandlers = {}; // Store cleanup functions
    this.currentPath = window.location.pathname;

    // Listen to popstate (back/forward buttons)
    window.addEventListener('popstate', () => {
      this.navigate(window.location.pathname, false);
    });

    // Intercept link clicks
    this.setupLinkInterception();
  }

  /**
   * Register a route
   * @param {string} path - Route path
   * @param {Function} handler - Function that renders the view
   * @param {Function} cleanup - Optional cleanup function
   */
  on(path, handler, cleanup = null) {
    this.routes[path] = handler;
    if (cleanup) {
      this.cleanupHandlers[path] = cleanup;
    }
    return this;
  }

  /**
   * Navigate to a path
   * @param {string} path - Path to navigate to
   * @param {boolean} pushState - Whether to push to history (default: true)
   */
  navigate(path, pushState = true) {
    // Check if route exists
    const handler = this.routes[path] || this.routes['/404'];

    if (!handler) {
      console.error(`No route found for ${path}`);
      return;
    }

    // Call cleanup handler for current route before leaving
    if (this.currentPath && this.cleanupHandlers[this.currentPath]) {
      this.cleanupHandlers[this.currentPath]();
    }

    // Update history
    if (pushState && path !== this.currentPath) {
      window.history.pushState({}, '', path);
    }

    // Update current path
    this.currentPath = path;

    // Clear app container
    const app = document.querySelector('#app');
    if (app) {
      app.innerHTML = '';
    }

    // Execute route handler
    handler();

    // Scroll to top
    window.scrollTo(0, 0);

    // Update active nav links
    this.updateActiveLinks();
  }

  /**
   * Setup click interception for internal links
   */
  setupLinkInterception() {
    document.addEventListener('click', (e) => {
      // Check if clicked element is a link or inside a link
      const link = e.target.closest('a[href^="/"]');

      if (link) {
        e.preventDefault();
        const path = link.getAttribute('href');
        this.navigate(path);
      }
    });
  }

  /**
   * Update active class on navigation links
   */
  updateActiveLinks() {
    const links = document.querySelectorAll('a[href^="/"]');
    links.forEach(link => {
      const href = link.getAttribute('href');
      if (href === this.currentPath) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  }

  /**
   * Start the router
   */
  init() {
    // Navigate to current path
    this.navigate(this.currentPath, false);
  }
}

// Create singleton instance
export const router = new Router();

// Convenience functions
export function initRouter(routes) {
  Object.entries(routes).forEach(([path, handler]) => {
    router.on(path, handler);
  });
  router.init();
}

export function navigateTo(path) {
  router.navigate(path);
}

// Export route constants
export const ROUTES = {
  HOME: '/',
  CUPOLA: '/cupola',
  NBL: '/nbl',
  DASHBOARD: '/dashboard',
  ABOUT: '/about'
};
