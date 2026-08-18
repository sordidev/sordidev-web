export function goToSection(id: string) {
  const target = id === 'home' ? document.body : document.getElementById(id)
  if (!target) return

  if (id === 'home') {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    history.replaceState(null, '', window.location.pathname)
    return
  }

  target.scrollIntoView({ behavior: 'smooth', block: 'start' })
  history.replaceState(null, '', `#${id}`)
}
