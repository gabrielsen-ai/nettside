import { useCallback, useMemo } from 'react'
import Particles from 'react-tsparticles'
import { loadSlim } from 'tsparticles-slim'
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion'

export default function ParticleBackground() {
  const prefersReduced = usePrefersReducedMotion()

  const particlesInit = useCallback(async (engine) => {
    await loadSlim(engine)
  }, [])

  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768

  const options = useMemo(() => ({
    fullScreen: false,
    fpsLimit: 60,
    particles: {
      number: {
        value: isMobile ? 20 : 40,
        density: {
          enable: true,
          area: 900
        }
      },
      color: {
        value: ['#2563EB', '#06B6D4', '#3B82F6']
      },
      shape: {
        type: 'circle'
      },
      opacity: {
        value: { min: 0.08, max: 0.2 },
        animation: {
          enable: true,
          speed: 0.3,
          minimumValue: 0.05,
          sync: false
        }
      },
      size: {
        value: { min: 1, max: 3 },
        animation: {
          enable: true,
          speed: 1,
          minimumValue: 0.5,
          sync: false
        }
      },
      move: {
        enable: true,
        speed: 0.4,
        direction: 'none',
        random: true,
        straight: false,
        outModes: {
          default: 'out'
        }
      },
      links: {
        enable: true,
        distance: 150,
        color: '#2563EB',
        opacity: 0.06,
        width: 1
      }
    },
    interactivity: {
      events: {
        onHover: {
          enable: !isMobile,
          mode: 'grab'
        },
        resize: true
      },
      modes: {
        grab: {
          distance: 140,
          links: {
            opacity: 0.12
          }
        }
      }
    },
    detectRetina: true
  }), [isMobile])

  if (prefersReduced) return null

  return (
    <Particles
      id="hero-particles"
      init={particlesInit}
      options={options}
      className="absolute inset-0 z-0"
    />
  )
}
