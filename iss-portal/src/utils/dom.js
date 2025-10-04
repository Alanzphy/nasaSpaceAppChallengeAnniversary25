/**
 * DOM Utilities
 * Helper functions for DOM manipulation
 */

/**
 * Create an element with attributes and children
 * @param {string} tag - HTML tag name
 * @param {Object} attrs - Attributes object
 * @param {Array|string} children - Children elements or text
 * @returns {HTMLElement}
 */
export function createElement(tag, attrs = {}, children = []) {
  const element = document.createElement(tag);

  // Set attributes
  Object.entries(attrs).forEach(([key, value]) => {
    if (key === 'className') {
      element.className = value;
    } else if (key === 'onClick') {
      element.addEventListener('click', value);
    } else if (key.startsWith('on')) {
      const event = key.toLowerCase().substring(2);
      element.addEventListener(event, value);
    } else {
      element.setAttribute(key, value);
    }
  });

  // Add children
  if (typeof children === 'string') {
    element.textContent = children;
  } else if (Array.isArray(children)) {
    children.forEach(child => {
      if (typeof child === 'string') {
        element.appendChild(document.createTextNode(child));
      } else if (child instanceof HTMLElement) {
        element.appendChild(child);
      }
    });
  }

  return element;
}

/**
 * Query selector shorthand
 * @param {string} selector - CSS selector
 * @param {HTMLElement} parent - Parent element (default: document)
 * @returns {HTMLElement|null}
 */
export function $(selector, parent = document) {
  return parent.querySelector(selector);
}

/**
 * Query selector all shorthand
 * @param {string} selector - CSS selector
 * @param {HTMLElement} parent - Parent element (default: document)
 * @returns {NodeList}
 */
export function $$(selector, parent = document) {
  return parent.querySelectorAll(selector);
}

/**
 * Set multiple attributes on an element
 * @param {HTMLElement} element - Target element
 * @param {Object} attrs - Attributes object
 */
export function setAttributes(element, attrs) {
  Object.entries(attrs).forEach(([key, value]) => {
    element.setAttribute(key, value);
  });
}

/**
 * Add multiple event listeners
 * @param {HTMLElement} element - Target element
 * @param {Object} events - Events object { eventName: handler }
 */
export function on(element, events) {
  Object.entries(events).forEach(([event, handler]) => {
    element.addEventListener(event, handler);
  });
}

/**
 * Remove element from DOM
 * @param {HTMLElement} element - Element to remove
 */
export function remove(element) {
  if (element && element.parentNode) {
    element.parentNode.removeChild(element);
  }
}

/**
 * Empty an element's children
 * @param {HTMLElement} element - Element to empty
 */
export function empty(element) {
  while (element.firstChild) {
    element.removeChild(element.firstChild);
  }
}

/**
 * Toggle class on element
 * @param {HTMLElement} element - Target element
 * @param {string} className - Class name to toggle
 */
export function toggleClass(element, className) {
  element.classList.toggle(className);
}

/**
 * Add class(es) to element
 * @param {HTMLElement} element - Target element
 * @param {string|Array} classNames - Class name(s) to add
 */
export function addClass(element, classNames) {
  if (Array.isArray(classNames)) {
    element.classList.add(...classNames);
  } else {
    element.classList.add(classNames);
  }
}

/**
 * Remove class(es) from element
 * @param {HTMLElement} element - Target element
 * @param {string|Array} classNames - Class name(s) to remove
 */
export function removeClass(element, classNames) {
  if (Array.isArray(classNames)) {
    element.classList.remove(...classNames);
  } else {
    element.classList.remove(classNames);
  }
}

/**
 * Check if element has class
 * @param {HTMLElement} element - Target element
 * @param {string} className - Class name to check
 * @returns {boolean}
 */
export function hasClass(element, className) {
  return element.classList.contains(className);
}
