
/**
 * Button component for consistent styling across the application
 * @param {Object} props - Component props
 * @param {React.ReactNode} props.children - Button content
 * @param {'primary'|'secondary'|'outline'|'link'|'register'} [props.variant='primary'] - Button style variant
 * @param {'small'|'default'|'large'} [props.size='default'] - Button size
 * @param {string} [props.className=''] - Additional CSS classes
 * @param {boolean} [props.disabled=false] - Whether button is disabled
 * @param {Function} [props.onClick] - Click handler
 * @param {'button'|'submit'|'reset'} [props.type='button'] - Button type
 * @returns {React.ReactElement} Button component
 */
const Button = ({
  children,
  variant = 'primary',
  size = 'default',
  className = '',
  disabled = false,
  onClick,
  type = 'button',
  ...props
}) => {
  const baseClasses = 'inline-flex items-center justify-center font-medium transition duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-canvas';

  const variantClasses = {
  primary: 'text-primary-ink bg-primary hover:bg-primary/90 focus:ring-primary',
  secondary: 'text-ink border border-border hover:border-primary/50 focus:ring-primary',
  outline: 'text-ink border border-border hover:border-primary/50 focus:ring-primary',
  link: 'text-muted hover:text-ink',
  register: 'bg-primary text-primary-ink hover:bg-primary/90 focus:ring-primary'
  };

  const sizeClasses = {
    small: 'py-2 px-4 text-sm rounded-md',
    default: 'py-2.5 px-4 text-sm rounded-md',
    large: 'py-4 px-6 text-lg rounded-md'
  };

  const disabledClasses = disabled
    ? 'opacity-50 cursor-not-allowed pointer-events-none'
    : '';

  const classes = `
    ${baseClasses}
    ${variantClasses[variant] || variantClasses.primary}
    ${sizeClasses[size]}
    ${disabledClasses}
    ${className}
  `.trim();

  return (
    <button
      type={type}
      className={classes}
      disabled={disabled}
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  );
};


export default Button;