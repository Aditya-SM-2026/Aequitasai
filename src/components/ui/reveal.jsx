import { useReveal } from '@hooks/use-reveal';

/**
 * Fades + lifts children into place once they enter the viewport.
 * Content is present and readable without JS; this only adds motion.
 */
const Reveal = ({ as: Element = 'div', delay = 0, className = '', children, ...props }) => {
  const { ref, isVisible } = useReveal();

  return (
    <Element
      ref={ref}
      className={`reveal ${isVisible ? 'is-visible' : ''} ${className}`.trim()}
      style={{ transitionDelay: isVisible ? `${delay}ms` : '0ms' }}
      {...props}
    >
      {children}
    </Element>
  );
};

export default Reveal;
