import './ShinyText.css'

export default function ShinyText({
  children,
  className = '',
  shimmerWidth = 80,
  speed = 3
}) {
  return (
    <span
      className={`shiny-text ${className}`}
      style={{
        backgroundImage: `linear-gradient(
          90deg,
          currentColor 0%,
          currentColor 40%,
          rgba(255, 255, 255, 0.9) 50%,
          currentColor 60%,
          currentColor 100%
        )`,
        backgroundSize: `${shimmerWidth * 2}% 100%`,
        animationDuration: `${speed}s`,
      }}
    >
      {children}
    </span>
  )
}
