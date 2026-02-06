export default function Container({ children, className = '', size = 'default' }) {
  const sizes = {
    small: 'max-w-4xl',
    default: 'max-w-7xl',
    large: 'max-w-[1600px]',
    full: 'max-w-none'
  }

  return (
    <div className={`mx-auto px-6 md:px-8 lg:px-12 ${sizes[size]} ${className}`}>
      {children}
    </div>
  )
}
