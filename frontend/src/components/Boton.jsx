export default function Boton({ children, variant = 'primary', ...props }) {
  return (
    <button className={`button ${variant === 'secondary' ? 'secondary' : ''}`.trim()} {...props}>
      {children}
    </button>
  );
}