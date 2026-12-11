import React from 'react';

/**
 * Centralized icon component for consistent icon management
 * @param {Object} props - Component props
 * @param {string} props.name - Icon identifier
 * @param {number} [props.size=24] - Icon size in pixels
 * @param {string} [props.className=''] - Additional CSS classes
 * @param {string} [props.color='currentColor'] - Icon color
 * @param {Object} [props.style={}] - Additional inline styles
 * @param {Function} [props.onClick] - Click handler for interactive icons
 * @param {string} [props.ariaLabel] - Accessibility label
 * @returns {React.ReactElement} Icon component
 */
const Icon = ({
  name,
  size = 24,
  className = '',
  color = 'currentColor',
  style = {},
  onClick,
  ariaLabel,
  ...props
}) => {
  const iconProps = {
    width: size,
    height: size,
    viewBox: '0 0 20 20',
    fill: 'none',
    xmlns: 'http://www.w3.org/2000/svg',
    className: `icon icon-${name} ${className}`.trim(),
    style,
    onClick,
    'aria-label': ariaLabel || `${name} icon`,
    role: onClick ? 'button' : 'img',
    ...props,
  };

  const icons = {
    eye: (
      <svg {...iconProps}>
        <path d="M1.75 10C1.75 10 4.75 4 10 4C15.25 4 18.25 10 18.25 10C18.25 10 15.25 16 10 16C4.75 16 1.75 10 1.75 10Z" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M10 12.25C11.2426 12.25 12.25 11.2426 12.25 10C12.25 8.75736 11.2426 7.75 10 7.75C8.75736 7.75 7.75 8.75736 7.75 10C7.75 11.2426 8.75736 12.25 10 12.25Z" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  };

  const IconComponent = icons[name];

  if (!IconComponent) {
    console.warn(`Icon "${name}" not found. Available icons: ${Object.keys(icons).join(', ')}`);
    return null;
  }

  return IconComponent;
};

export default Icon;
