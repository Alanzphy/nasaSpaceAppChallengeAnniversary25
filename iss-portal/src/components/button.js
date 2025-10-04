/**
 * Button Component
 * Reusable button generator
 */

import { createElement } from '../utils/dom.js';

/**
 * Create a button element
 * @param {Object} options - Button options
 * @param {string} options.text - Button text
 * @param {string} options.variant - Button variant (primary, secondary, ghost, icon)
 * @param {string} options.size - Button size (sm, lg)
 * @param {Function} options.onClick - Click handler
 * @param {string} options.href - Link href (makes it an anchor)
 * @param {string} options.icon - Icon HTML or emoji
 * @param {boolean} options.disabled - Disabled state
 * @returns {HTMLElement}
 */
export function createButton({
  text = '',
  variant = 'primary',
  size = '',
  onClick = null,
  href = null,
  icon = null,
  disabled = false
} = {}) {
  const classes = ['btn', `btn-${variant}`];

  if (size) {
    classes.push(`btn-${size}`);
  }

  const attrs = {
    className: classes.join(' ')
  };

  if (disabled) {
    attrs.disabled = true;
  }

  if (onClick) {
    attrs.onClick = onClick;
  }

  if (href) {
    attrs.href = href;
  }

  const children = [];

  if (icon && variant === 'icon') {
    children.push(icon);
  } else {
    if (icon) {
      children.push(createElement('span', {}, icon));
    }
    if (text) {
      children.push(createElement('span', {}, text));
    }
  }

  const tag = href ? 'a' : 'button';

  return createElement(tag, attrs, children);
}
