import './StarBorder.css'

export default function StarBorder({
  children,
  className = '',
  color = 'rgba(37, 99, 235, 0.6)',
  speed = 4
}) {
  return (
    <div
      className={`star-border-container ${className}`}
      style={{
        '--star-color': color,
        '--star-speed': `${speed}s`,
      }}
    >
      <div className="star-border-content">
        {children}
      </div>
    </div>
  )
}
