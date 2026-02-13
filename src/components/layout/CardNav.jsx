import { useLayoutEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { gsap } from 'gsap'
import { ArrowUpRight } from 'lucide-react'
import './CardNav.css'

const CardNav = ({
  items,
  className = '',
  ease = 'power3.out'
}) => {
  const [isOpen, setIsOpen] = useState(false)
  const panelRef = useRef(null)
  const cardsRef = useRef([])
  const tlRef = useRef(null)
  const navigate = useNavigate()

  const calculateHeight = () => {
    const panelEl = panelRef.current
    if (!panelEl) return 200

    const contentEl = panelEl.querySelector('.card-nav-panel-content')
    if (contentEl) {
      const saved = {
        visibility: contentEl.style.visibility,
        position: contentEl.style.position,
        height: contentEl.style.height
      }

      contentEl.style.visibility = 'visible'
      contentEl.style.position = 'static'
      contentEl.style.height = 'auto'
      contentEl.offsetHeight

      const h = contentEl.scrollHeight + 16

      contentEl.style.visibility = saved.visibility
      contentEl.style.position = saved.position
      contentEl.style.height = saved.height

      return h
    }
    return 200
  }

  const createTimeline = () => {
    const panelEl = panelRef.current
    if (!panelEl) return null

    gsap.set(panelEl, { height: 0, opacity: 0 })
    gsap.set(cardsRef.current, { y: 20, opacity: 0 })

    const tl = gsap.timeline({ paused: true })

    tl.to(panelEl, {
      height: calculateHeight,
      opacity: 1,
      duration: 0.35,
      ease
    })

    tl.to(cardsRef.current, { y: 0, opacity: 1, duration: 0.3, ease, stagger: 0.05 }, '-=0.15')

    return tl
  }

  useLayoutEffect(() => {
    const tl = createTimeline()
    tlRef.current = tl
    return () => {
      tl?.kill()
      tlRef.current = null
    }
  }, [ease, items])

  useLayoutEffect(() => {
    const handleResize = () => {
      if (!tlRef.current) return
      if (isOpen) {
        gsap.set(panelRef.current, { height: calculateHeight() })
        tlRef.current.kill()
        const newTl = createTimeline()
        if (newTl) {
          newTl.progress(1)
          tlRef.current = newTl
        }
      } else {
        tlRef.current.kill()
        const newTl = createTimeline()
        if (newTl) tlRef.current = newTl
      }
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [isOpen])

  const closeMenu = () => {
    const tl = tlRef.current
    if (!tl || !isOpen) return
    tl.eventCallback('onReverseComplete', () => setIsOpen(false))
    tl.reverse()
  }

  const toggleMenu = () => {
    const tl = tlRef.current
    if (!tl) return
    if (!isOpen) {
      setIsOpen(true)
      tl.play(0)
    } else {
      closeMenu()
    }
  }

  const handleCardClick = (to) => {
    closeMenu()
    navigate(to)
  }

  const setCardRef = (i) => (el) => {
    if (el) cardsRef.current[i] = el
  }

  return (
    <div className={`card-nav-container ${className}`}>
      {/* Floating hamburger button */}
      <div
        className={`hamburger-trigger ${isOpen ? 'open' : ''}`}
        onClick={toggleMenu}
        role="button"
        aria-label={isOpen ? 'Lukk meny' : 'Åpne meny'}
        tabIndex={0}
      >
        <div className="hamburger-line" />
        <div className="hamburger-line" />
      </div>

      {/* Expanding panel behind the trigger */}
      <div ref={panelRef} className={`card-nav-panel ${isOpen ? 'open' : ''}`}>
        <div className="card-nav-panel-content">
          {(items || []).map((item, idx) => (
            <button
              key={`${item.label}-${idx}`}
              className="nav-card"
              ref={setCardRef(idx)}
              style={{ background: item.bg, color: item.textColor }}
              onClick={() => handleCardClick(item.to)}
              type="button"
            >
              <div className="nav-card-label">
                <ArrowUpRight size={16} aria-hidden="true" />
                {item.label}
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export default CardNav
