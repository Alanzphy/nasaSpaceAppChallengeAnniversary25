/**
 * Navbar Component
 * Navigation bar with mobile support
 */

import { ROUTES } from '../router.js';
import { createElement } from '../utils/dom.js';

export function createNavbar() {
  const navbar = createElement('nav', { className: 'navbar' }, [
    createElement('div', { className: 'container navbar-container' }, [
      // Logo
      createElement('a', {
        href: ROUTES.HOME,
        className: 'navbar-logo'
      }, [
        createElement('div', { className: 'navbar-logo-icon' }, '🛰️'),
        createElement('span', {}, 'ISS PORTAL')
      ]),

      // Navigation Links
      createElement('div', {
        className: 'navbar-nav',
        id: 'navbar-nav'
      }, [
        createElement('a', {
          href: ROUTES.HOME,
          className: 'navbar-link'
        }, 'Home'),
        createElement('a', {
          href: ROUTES.CUPOLA,
          className: 'navbar-link'
        }, 'Cupola Vision'),
        createElement('a', {
          href: ROUTES.NBL,
          className: 'navbar-link'
        }, 'NBL Simulator'),
        createElement('a', {
          href: ROUTES.DASHBOARD,
          className: 'navbar-link'
        }, 'Benefits'),
        createElement('a', {
          href: ROUTES.ABOUT,
          className: 'navbar-link'
        }, 'About')
      ]),

      // Mobile Toggle
      createElement('button', {
        className: 'navbar-toggle',
        id: 'navbar-toggle',
        onClick: toggleMobileMenu
      }, [
        createElement('span'),
        createElement('span'),
        createElement('span')
      ])
    ])
  ]);

  return navbar;
}

function toggleMobileMenu() {
  const navbarNav = document.getElementById('navbar-nav');
  const toggle = document.getElementById('navbar-toggle');

  navbarNav.classList.toggle('active');
  toggle.classList.toggle('active');
}

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
  const navbar = document.querySelector('.navbar');
  const navbarNav = document.getElementById('navbar-nav');
  const toggle = document.getElementById('navbar-toggle');

  if (navbar && !navbar.contains(e.target)) {
    navbarNav?.classList.remove('active');
    toggle?.classList.remove('active');
  }
});
