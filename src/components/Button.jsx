import { Link } from 'react-router-dom';
const styles = {
  gold: 'bg-gold text-emerald-900 hover:bg-ivory',
  emerald: 'bg-emerald text-ivory hover:bg-gold hover:text-emerald-900',
  outline: 'border border-gold text-ivory hover:bg-gold hover:text-emerald-900',
  outlineDark: 'border border-emerald text-emerald hover:bg-emerald hover:text-ivory',
};
export default function Button({ to, href, variant = 'gold', children, className = '', ...rest }) {
  const cls = `group inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold tracking-wide transition-colors duration-300 ${styles[variant]} ${className}`;
  if (to) return <Link to={to} className={cls} {...rest}>{children}</Link>;
  if (href) return <a href={href} className={cls} {...rest}>{children}</a>;
  return <button className={cls} {...rest}>{children}</button>;
}
