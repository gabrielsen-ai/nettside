import PillNav from './PillNav'

const navItems = [
  { href: '#du-far', label: 'Du får' },
  { href: '#hvordan', label: 'Slik fungerer det' },
  { href: '#priser', label: 'Priser' },
  { href: '#kontakt', label: 'Kontakt' },
  { href: '#om', label: 'Om oss' }
]

export default function Navigation() {
  return (
    <PillNav
      logo="/GAI.png"
      logoAlt="Gabrielsen AI"
      items={navItems}
      baseColor="#0F172A"
      pillColor="#FFFFFF"
      hoveredPillTextColor="#FFFFFF"
      pillTextColor="#0F172A"
    />
  )
}
