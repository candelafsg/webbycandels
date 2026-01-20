import './button.css';

export const Button = ({
  children,
  onClick = () => {},
  type = 'button',
  className = '',
  ariaLabel,
  title,
  icon = false,
  iconPosition = 'right',
  iconElement = null,
  ...rest
}) => {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`Button ${className} ${icon ? 'has-icon' : ''}`}
      aria-label={
        ariaLabel || (typeof children === 'string' ? children : undefined)
      }
      title={title}
      {...rest}
    >
      {icon && iconPosition === 'left' && (
        <span className="Button-icon" aria-hidden="true">
          {iconElement}
        </span>
      )}

      <span className="Button-text">{children}</span>

      {icon && iconPosition === 'right' && (
        <span className="Button-icon" aria-hidden="true">
          {iconElement}
        </span>
      )}
    </button>
  );
};
