'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import * as D from '@/lib/data'
import { Icon, Avatar } from '@/components/ui'
import { Logo } from '@/components/logo'

const nav = [
  ['/', 'Overview'],
  ['/accounts', 'Accounts'],
  ['/transactions', 'Transactions'],
  ['/cards', 'Cards'],
  ['/payments', 'Payments'],
  ['/investments', 'Investments'],
]

function NotificationsMenu() {
  const [open, setOpen] = useState(false)
  const [items, setItems] = useState(D.notifications)
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const close = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false) }
    document.addEventListener('mousedown', close)
    return () => document.removeEventListener('mousedown', close)
  }, [])
  const unread = items.filter((n) => !n.read).length
  return (
    <div className="notif-menu" ref={ref}>
      <button className={`icon-btn ${open ? 'on' : ''}`} aria-label="Notifications" aria-expanded={open} onClick={() => setOpen(!open)}>
        <Icon name="bell" size={17} />{unread > 0 && <i className="badge" />}
      </button>
      {open && (
        <div className="menu notif-panel">
          <div className="row between notif-head"><b>Notifications</b><button className="link sm" onClick={() => setItems(items.map((n) => ({ ...n, read: true })))}>Mark all read</button></div>
          {items.slice(0, 5).map((n) => (
            <button key={n.id} className={`notif ${n.read ? '' : 'unread'}`} onClick={() => setItems(items.map((x) => (x.id === n.id ? { ...x, read: true } : x)))}>
              <span className={`notif-ic ${n.type}`}><Icon name={n.icon} size={16} /></span>
              <div><b>{n.title}</b><p>{n.body}</p><span className="muted sm">{n.time}</span></div>
              {!n.read && <i className="dot" />}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const [menu, setMenu] = useState(false)
  useEffect(() => { setMenu(false) }, [pathname])
  return (
    <div className={`app ${pathname === '/' ? 'is-home' : ''}`}>
      <header className="topbar">
        <div className="topbar-in">
          <button className="icon-btn menu-btn" aria-label={menu ? 'Close menu' : 'Open menu'} aria-expanded={menu} onClick={() => setMenu(!menu)}><Icon name={menu ? 'close' : 'menu'} size={18} /></button>
          <Link href="/" className="logo" aria-label="LSG Bank home"><Logo size={30} /><span className="wordmark">LSG<em>Bank</em></span></Link>
          <nav aria-label="Main navigation" className="main-nav">
            {nav.map(([href, label]) => (
              <Link key={href} href={href} className={pathname === href ? 'on' : ''} aria-current={pathname === href ? 'page' : undefined}>{label}</Link>
            ))}
          </nav>
          <div className="topbar-actions">
            <button className="icon-btn" aria-label="Search"><Icon name="search" size={17} /></button>
            <NotificationsMenu />
            <span className="topbar-sep" />
            <button className="user-chip" aria-label="Account menu"><Avatar name={D.user.name} size={30} color="#e5484d" /><span>{D.user.name.split(' ')[0]}</span></button>
          </div>
        </div>
        {menu && (
          <nav className="mobile-nav" aria-label="Mobile navigation">
            {nav.map(([href, label]) => (
              <Link key={href} href={href} className={pathname === href ? 'on' : ''} aria-current={pathname === href ? 'page' : undefined}>{label}<Icon name="chevron" size={14} /></Link>
            ))}
          </nav>
        )}
      </header>
      <main id="main-content" tabIndex={-1}>{children}</main>
      <footer className="foot">
        <div className="foot-in">
          <span>© 2026 LSG Bank, N.A. Member FDIC. Equal Housing Lender.</span>
          <nav><a>Privacy</a><a>Terms</a><a>Security</a><a>Accessibility</a></nav>
        </div>
      </footer>
    </div>
  )
}
