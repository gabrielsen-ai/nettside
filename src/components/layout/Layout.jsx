import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Plasma from '../animations/Plasma'
import ScrollProgressBar from '../ui/ScrollProgressBar'
import Footer from './Footer'
import CardNav from './CardNav'

const navItems = [
  {
    label: 'Pakkene',
    bg: 'linear-gradient(135deg, #2563EB, #06B6D4)',
    textColor: '#fff',
    to: '/om-pakkene'
  },
  {
    label: 'Prosess',
    bg: 'linear-gradient(135deg, #1D4ED8, #2563EB)',
    textColor: '#fff',
    to: '/prosess'
  },
  {
    label: 'FAQ',
    bg: 'linear-gradient(135deg, #06B6D4, #10B981)',
    textColor: '#fff',
    to: '/faq'
  },
  {
    label: 'Eksempler',
    bg: 'linear-gradient(135deg, #10B981, #06B6D4)',
    textColor: '#fff',
    to: '/eksempler'
  }
]

function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash)
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 100)
        return
      }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])

  return null
}

export default function Layout() {
  return (
    <div className="min-h-screen bg-bg">
      <div className="fixed inset-0 z-0">
        <Plasma
          color="#2563EB"
          speed={0.4}
          scale={1}
          opacity={0.45}
          mouseInteractive={false}
        />
      </div>

      <div className="relative z-10">
        <ScrollProgressBar />
        <CardNav items={navItems} />
        <ScrollToTop />

        <main>
          <Outlet />
        </main>

        <Footer />
      </div>
    </div>
  )
}
