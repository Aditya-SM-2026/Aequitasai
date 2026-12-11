const ClientLogo = ({ logo, name, className = '', ...props }) => (
  <img
    src={logo}
    alt={`${name} logo`}
    className={`client-logo-image ${className}`.trim()}
    loading="lazy"
    {...props}
  />
);

export default ClientLogo;
