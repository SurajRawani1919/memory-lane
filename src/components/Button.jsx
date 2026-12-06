import { Link } from 'react-router-dom';

/**
 * One button for the whole site.
 * Pass `to` to render a router link that looks like a button.
 * variant: 'primary' | 'secondary' | 'ghost'
 */
export default function Button({ to, variant = 'primary', size, className = '', children, ...rest }) {
  const classes = ['button', `button--${variant}`, size === 'large' && 'button--large', className]
    .filter(Boolean)
    .join(' ');

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {children}
      </Link>
    );
  }

  return (
    <button type="button" className={classes} {...rest}>
      {children}
    </button>
  );
}
