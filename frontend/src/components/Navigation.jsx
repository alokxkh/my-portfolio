import { createElement } from 'react'
import { useEffect, useId, useRef, useState } from 'react'
import { ArrowDownToLine, Menu, Moon, Search, Sun, X } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'

const links = [
  { label: 'About', target: 'about' },
  { label: 'Stack', target: 'skills' },
  { label: 'Projects', target: 'projects' },
  { label: 'Experience', target: 'experience' },
  { label: 'Contact', target: 'contact' },
]

const searchItems = [
  { label: 'About me', category: 'Section', target: 'about' },
  { label: 'Tech stack', category: 'Section', target: 'skills' },
  { label: 'Projects', category: 'Section', target: 'projects' },
  { label: 'Experiences', category: 'Section', target: 'experience' },
  { label: 'Certifications', category: 'Section', target: 'certifications' },
  { label: 'Education', category: 'Section', target: 'education' },
  { label: 'Contribution graph', category: 'Section', target: 'contributions' },
  { label: 'Resume', category: 'Section', target: 'resume' },
  { label: 'Contact', category: 'Section', target: 'contact' },
]

export default function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')
  const [isScrolled, setIsScrolled] = useState(false)
  const [query, setQuery] = useState('')
  const [theme, setTheme] = useState(() => {
    try {
      return window.localStorage.getItem('portfolio-theme') === 'light' ? 'light' : 'dark'
    } catch {
      return 'dark'
    }
  })
  const menuId = useId()
  const searchId = useId()
  const searchDialogRef = useRef(null)

  useEffect(() => {
    const updateHeader = () => setIsScrolled(window.scrollY > 24)
    updateHeader()
    window.addEventListener('scroll', updateHeader, { passive: true })
    return () => window.removeEventListener('scroll', updateHeader)
  }, [])

  useEffect(() => {
    const sections = links
      .map(({ target }) => document.getElementById(target))
      .filter(Boolean)
    if (!sections.length) return

    const observer = new IntersectionObserver((entries) => {
      const visibleSection = entries
        .filter((entry) => entry.isIntersecting)
        .sort((first, second) => second.intersectionRatio - first.intersectionRatio)[0]
      if (visibleSection) setActiveSection(visibleSection.target.id)
    }, { rootMargin: '-20% 0px -65% 0px', threshold: [0, 0.2, 0.5, 1] })

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const handleKeyDown = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setMenuOpen(false)
        setSearchOpen(true)
      }

      if (event.key === 'Escape') setMenuOpen(false)
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  useEffect(() => {
    document.documentElement.dataset.theme = theme

    const themeColor = document.querySelector('meta[name="theme-color"]')
    if (themeColor) themeColor.setAttribute('content', theme === 'dark' ? '#1E201E' : '#f2eee5')

    try {
      window.localStorage.setItem('portfolio-theme', theme)
    } catch {
      // The visual theme still works if storage is unavailable.
    }
  }, [theme])

  useEffect(() => {
    const dialog = searchDialogRef.current
    if (!dialog) return

    if (searchOpen && !dialog.open) dialog.showModal()
    if (!searchOpen && dialog.open) dialog.close()
  }, [searchOpen])

  const closeMenu = () => setMenuOpen(false)
  const closeSearch = () => {
    setSearchOpen(false)
    setQuery('')
  }
  const normalizedQuery = query.trim().toLowerCase()
  const results = searchItems.filter((item) => (
    !normalizedQuery
    || item.label.toLowerCase().includes(normalizedQuery)
  ))

  const selectFirstResult = (event) => {
    event.preventDefault()
    if (!results[0]) return
    window.location.hash = results[0].target
    closeSearch()
  }

  return (
    <header className={isScrolled ? 'site-header is-scrolled' : 'site-header'}>
      <div className="header-inner">
        <a className="brand" href="#home" onClick={closeMenu}>
          Alok Kharwar<span aria-hidden="true">.</span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls={menuId}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen
            ? <X size={20} strokeWidth={1.8} aria-hidden="true" />
            : <Menu size={20} strokeWidth={1.8} aria-hidden="true" />}
        </button>

        <div className="nav-right">
          <nav
            className={menuOpen ? 'primary-navigation is-open' : 'primary-navigation'}
            id={menuId}
            aria-label="Primary navigation"
          >
            <ul>
              {links.map(({ label, target }) => (
                <li key={target}>
                  <a
                    href={'#' + target}
                    onClick={closeMenu}
                    aria-current={activeSection === target ? 'location' : undefined}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="nav-controls">
            <a className="header-resume" href="/resume.pdf" download="Alok_Kharwar_Resume.pdf">
              <span>Resume</span>
              <ArrowDownToLine size={15} aria-hidden="true" />
            </a>
            <button
              className="search-trigger"
              type="button"
              aria-label="Search portfolio"
              aria-keyshortcuts="Meta+K Control+K"
              onClick={() => {
                closeMenu()
                setSearchOpen(true)
              }}
            >
              <Search size={17} strokeWidth={1.8} aria-hidden="true" />
              <span>Search</span>
            </button>

            {createElement(
              motion.button,
              {
                className: 'theme-switch',
                type: 'button',
                'aria-label': theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme',
                'aria-pressed': theme === 'dark',
                onClick: () => setTheme((current) => current === 'light' ? 'dark' : 'light'),
                animate: {
                  backgroundColor: theme === 'dark' ? '#3c3d37' : '#e6e0d5',
                  borderColor: theme === 'dark' ? 'rgba(236, 223, 204, 0.2)' : 'rgba(30, 32, 30, 0.16)',
                  color: theme === 'dark' ? '#ecdfcc' : '#1e201e',
                },
                whileHover: { scale: 1.04 },
                whileTap: { scale: 0.96 },
                transition: { duration: 0.36, ease: 'easeInOut' },
              },
              createElement(
                AnimatePresence,
                { mode: 'wait', initial: false },
                createElement(
                  motion.span,
                  {
                    key: theme,
                    className: 'theme-switch-icon',
                    initial: { opacity: 0, rotate: theme === 'dark' ? -75 : 75, scale: 0.78 },
                    animate: { opacity: 1, rotate: 0, scale: 1 },
                    exit: { opacity: 0, rotate: theme === 'dark' ? 75 : -75, scale: 0.78 },
                    transition: { duration: 0.17, ease: 'easeInOut' },
                  },
                  createElement(theme === 'dark' ? Moon : Sun, {
                    size: 19,
                    strokeWidth: 1.9,
                    'aria-hidden': true,
                  }),
                ),
              ),
            )}
          </div>
        </div>
      </div>

      <dialog
        className="search-dialog"
        ref={searchDialogRef}
        aria-labelledby={searchId}
        onClose={closeSearch}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeSearch()
        }}
      >
        <form onSubmit={selectFirstResult}>
          <div className="search-dialog-heading">
            <label id={searchId} htmlFor="portfolio-search">Search the portfolio</label>
            <button className="search-close" type="button" aria-label="Close search" onClick={closeSearch}>
              <X size={19} aria-hidden="true" />
            </button>
          </div>
          <div className="search-input-wrap">
            <Search size={18} aria-hidden="true" />
            <input
              id="portfolio-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search projects and sections"
              autoFocus
            />
            <kbd>ESC</kbd>
          </div>
          <ul className="search-results" aria-label="Search results">
            {results.map((item) => (
              <li key={item.label}>
                <a href={'#' + item.target} onClick={closeSearch}>
                  <span>{item.label}</span>
                  <small>{item.category}</small>
                </a>
              </li>
            ))}
            {results.length === 0 && (
              <li className="search-empty">No matching projects or sections.</li>
            )}
          </ul>
        </form>
      </dialog>
    </header>
  )
}
