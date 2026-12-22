export default function Bouton({
  as: Component = 'button',
  children,
  className,
  variant,
  ...props
}) {
  return (
    <Component className={`btn btn--${variant} ${className || ''}`} {...props}>
      {children}
    </Component>
  )
}
