import { NavLink, Outlet } from 'react-router-dom'
import { useStore } from '../context/StoreContext'

const links = [
  { to: '/', label: 'Dashboard', icon: '▦' },
  { to: '/products', label: 'Products', icon: '◈' },
  { to: '/categories', label: 'Categories', icon: '◫' },
  { to: '/customers', label: 'Customers', icon: '♙' },
  { to: '/orders', label: 'Orders', icon: '▤' },
]

export default function Layout() {
  const { error, refresh } = useStore()

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand"><span className="brand-mark">S</span><span>Shop<span className="brand-light">Desk</span></span></div>
        <p className="sidebar-caption">WORKSPACE</p>
        <nav className="side-nav" aria-label="Main navigation">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.to === '/'}>
              <span className="nav-icon" aria-hidden="true">{link.icon}</span>
              {link.label}
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-footer">
          <span className="connection-dot" /> Laravel API connected
        </div>
      </aside>

      <div className="main-area">
        <header className="topbar">
          <div><span className="topbar-kicker">E-COMMERCE</span><strong>Management system</strong></div>
          <button className="button button-quiet" type="button" onClick={refresh}>↻ <span>Refresh data</span></button>
        </header>
        <main className="page-content">
          {error && (
            <div className="notice notice-error" role="alert">
              <span>{error} Check that Laravel is running on port 8000.</span>
              <button className="button button-quiet" type="button" onClick={refresh}>Try again</button>
            </div>
          )}
          <Outlet />
        </main>
      </div>
    </div>
  )
}
