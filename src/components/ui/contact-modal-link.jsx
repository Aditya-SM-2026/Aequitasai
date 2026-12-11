import { Link } from 'react-router-dom';
import { useContactChoice } from './contact-choice-context';

const ContactModalLink = ({ children, onClick, to = '/contact', ...props }) => {
  const { openContactModal } = useContactChoice();

  const handleClick = (event) => {
    onClick?.(event);
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    event.preventDefault();
    openContactModal();
  };

  return (
    <Link to={to} onClick={handleClick} {...props}>
      {children}
    </Link>
  );
};

export default ContactModalLink;
