import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion'

export default function GradientMesh() {
  const prefersReduced = usePrefersReducedMotion()

  return (
    <div className="absolute inset-0 z-[1] overflow-hidden pointer-events-none">
      {/* Gradient blob 1 - slow drift */}
      <div
        className={`absolute w-[800px] h-[800px] -top-[200px] -right-[200px] rounded-full opacity-[0.06] ${
          prefersReduced ? '' : 'animate-mesh-drift-1'
        }`}
        style={{
          background: 'radial-gradient(circle, rgba(37, 99, 235, 0.6), transparent 70%)',
          filter: 'blur(80px)',
        }}
      />

      {/* Gradient blob 2 - counter drift */}
      <div
        className={`absolute w-[600px] h-[600px] -bottom-[100px] -left-[100px] rounded-full opacity-[0.05] ${
          prefersReduced ? '' : 'animate-mesh-drift-2'
        }`}
        style={{
          background: 'radial-gradient(circle, rgba(6, 182, 212, 0.5), transparent 70%)',
          filter: 'blur(60px)',
        }}
      />

      {/* Gradient blob 3 - center float */}
      <div
        className={`absolute w-[500px] h-[500px] top-[30%] left-[40%] rounded-full opacity-[0.04] ${
          prefersReduced ? '' : 'animate-mesh-drift-3'
        }`}
        style={{
          background: 'radial-gradient(circle, rgba(37, 99, 235, 0.4), transparent 70%)',
          filter: 'blur(70px)',
        }}
      />
    </div>
  )
}
