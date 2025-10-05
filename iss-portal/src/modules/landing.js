/**
 * Landing Page Module
 * Main landing page with hero and modules section
 */

import { HeroEarth } from '../3d/hero-earth.js';
import { createButton } from '../components/button.js';
import { createNavbar } from '../components/navbar.js';
import { ROUTES } from '../router.js';
import { $, createElement } from '../utils/dom.js';

let heroEarth = null;

export function renderLanding() {
  const app = $('#app');

  // Create layout
  app.appendChild(createNavbar());
  app.appendChild(createHeroSection());
  app.appendChild(createModulesSection());

  // Initialize 3D Earth background
  initHeroEarth();
}

function initHeroEarth() {
  const earthContainer = document.querySelector('.hero-earth-background');
  if (earthContainer && !heroEarth) {
    heroEarth = new HeroEarth(earthContainer);
  }
}

export function cleanupLanding() {
  if (heroEarth) {
    heroEarth.dispose();
    heroEarth = null;
  }
}

function createHeroSection() {
  return createElement('section', { className: 'landing-hero' }, [
    // 3D Earth background
    createElement('div', { className: 'hero-earth-background' }),

    // Stars background (for additional depth)
    createStarsBackground(),

    // Hero content
    createElement('div', { className: 'hero-content container' }, [
      createElement('h1', {
        className: 'text-mega hero-title animate-fade-in-up'
      }, 'Experience the ISS Like Never Before'),

      createElement('p', {
        className: 'hero-subtitle animate-fade-in-up delay-100'
      }, 'See the world through the Cupola. Feel weightlessness. Understand the impact.'),

      // Feature badges
      createElement('div', {
        className: 'hero-badges animate-fade-in-up delay-200'
      }, [
        createElement('span', { className: 'feature-badge active' }, '✓ Interactive 360°'),
        createElement('span', { className: 'feature-badge active' }, '✓ Zero-G Simulation'),
        createElement('span', { className: 'feature-badge active' }, '✓ Real-time Data')
      ]),

      // CTAs
      createElement('div', {
        className: 'hero-ctas animate-fade-in-up delay-300'
      }, [
        createButton({
          text: 'Start Experience',
          variant: 'primary',
          size: 'lg',
          href: ROUTES.CUPOLA,
          icon: '→'
        }),
        createButton({
          text: 'Watch Demo',
          variant: 'secondary',
          size: 'lg',
          icon: '▶'
        })
      ])
    ]),

    // Scroll indicator
    createScrollIndicator()
  ]);
}

function createModulesSection() {
  return createElement('section', { className: 'modules-section' }, [
    createElement('div', { className: 'container' }, [
      // Header
      createElement('div', { className: 'modules-header' }, [
        createElement('h2', { className: 'modules-title' }, 'Choose Your Experience'),
        createElement('p', { className: 'modules-subtitle' },
          'Explore two unique perspectives of life aboard the International Space Station'
        )
      ]),

      // Modules grid
      createElement('div', { className: 'modules-grid' }, [
        createModuleCard({
          title: 'Cupola Vision 360°',
          description: 'Experience breathtaking Earth views from the ISS cupola - "the window to the world"',
          badge: '👁️ SIGHT',
          badgeColor: 'cupola',
          features: [
            '360° Earth observation',
            'Real-time ISS tracking',
            'Climate monitoring insights'
          ],
          icon: '🌍',
          href: ROUTES.CUPOLA,
          color: '#4A90E2'
        }),
        createModuleCard({
          title: 'NBL Zero-G Simulator',
          description: 'Train like an astronaut in the Neutral Buoyancy Lab and feel weightlessness',
          badge: '🎈 WEIGHTLESSNESS',
          badgeColor: 'nbl',
          features: [
            'Physics simulation',
            'Training missions',
            'Microgravity experiments'
          ],
          icon: '🎈',
          href: ROUTES.NBL,
          color: '#8B5CF6'
        })
      ])
    ])
  ]);
}

function createModuleCard({ title, description, badge, badgeColor, features, icon, href, color }) {
  return createElement('div', { className: 'card card-module hover-lift' }, [
    // Image/Icon area
    createElement('div', { className: 'card-module-image' }, [
      createElement('div', {
        className: `badge badge-${badgeColor} card-module-badge`
      }, badge),
      createElement('div', {
        style: `font-size: 60px; opacity: 0.3;`
      }, icon)
    ]),

    // Content
    createElement('h3', { className: 'card-module-title' }, title),
    createElement('p', { className: 'card-module-description' }, description),

    // Features
    createElement('div', { className: 'card-module-features' },
      features.map(feature =>
        createElement('div', { className: 'card-module-feature' }, feature)
      )
    ),

    // CTA
    createButton({
      text: 'Explore Module →',
      variant: 'primary',
      href: href
    })
  ]);
}

function createStarsBackground() {
  const stars = createElement('div', { className: 'hero-stars' });

  // Create random stars
  for (let i = 0; i < 50; i++) {
    const star = createElement('div', { className: 'star' });
    star.style.left = `${Math.random() * 100}%`;
    star.style.top = `${Math.random() * 100}%`;
    star.style.opacity = Math.random() * 0.8 + 0.2;

    // Random animation delay
    star.style.animation = `pulse ${2 + Math.random() * 3}s ease-in-out infinite`;
    star.style.animationDelay = `${Math.random() * 2}s`;

    stars.appendChild(star);
  }

  return stars;
}

function createScrollIndicator() {
  return createElement('div', { className: 'scroll-indicator' }, [
    createElement('div', { className: 'scroll-indicator-text' }, 'Scroll to explore'),
    createElement('div', { className: 'scroll-indicator-arrow' })
  ]);
}
