import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import { useAuth } from './client.jsx'

const paths = {
  search: 'M21 21l-5-5m2-5a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z',
  arrow: 'M4 12h15m-6-6 6 6-6 6',
  diagonal: 'M6 18 18 6M8 6h10v10',
  pin: 'M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0ZM12 7a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z',
  eye: 'M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Zm13 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
  comment: 'M21 4H3v14h4v3l5-3h9V4ZM7 9h10m-10 4h7',
  list: 'M8 6h13M8 12h13M8 18h13M3 6h.1M3 12h.1M3 18h.1',
  plus: 'M12 4v16M4 12h16',
  person: 'M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM4 21a8 8 0 0 1 16 0',
  menu: 'M3 6h18M3 12h18M3 18h18',
  close: 'm5 5 14 14M19 5 5 19',
  chevron: 'm6 9 6 6 6-6',
  edit: 'm13.5 6.5 4 4M4 20l4.5-1 11-11a2.8 2.8 0 0 0-4-4l-11 11L4 20Z',
  admin: 'M12 3 5 6v5c0 4.6 2.8 8 7 10 4.2-2 7-5.4 7-10V6l-7-3Zm-3 9 2 2 4-4',
  logout: 'M10 4H5v16h5m-1-8h11m-4-4 4 4-4 4',
  fork: 'M6 3v6c0 2 2 3 3 3s3-1 3-3V3M9 3v18m10-18v18m0-18c-3 2-4 5-4 8h4',
  camera: 'M3 7h4l2-3h6l2 3h4v13H3V7Zm12.5 6a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0Z',
  play: 'm8 5 12 7-12 7V5Z',
}

export function Icon({ name, size = 18, ...props }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}><path d={paths[name] || paths.list} /></svg>
}

export function BrandMark({ size = 32 }) {
  return <img className="brand-mark" src="/favicon.svg" alt="" width={size} height={size} />
}

export function Brand() {
  return <Link className="brand" to="/" aria-label="Cuenta Clara, inicio">
    <BrandMark />
    <span className="brand-wordmark">cuenta<span className="brand-divider">.</span><span className="brand-tail">clara</span></span>
  </Link>
}

export function Header() {
  const { user, client, account } = useAuth()
  const [logout, setLogout] = useState({})
  const profile = useRef(null)
  const location = useLocation()
  useEffect(() => {
    if (profile.current) profile.current.open = false
  }, [location.pathname])
  useEffect(() => {
    const dismiss = (event) => {
      const menu = profile.current
      if (menu?.open && !menu.contains(event.target)) menu.open = false
    }
    document.addEventListener('pointerdown', dismiss)
    return () => document.removeEventListener('pointerdown', dismiss)
  }, [])
  async function signOut() {
    setLogout({ busy: true })
    try {
      const { error } = await client.signOut()
      if (error) throw error
      window.location.assign('/')
    } catch {
      setLogout({ error: 'No pudimos cerrar sesión. Intenta de nuevo.' })
    }
  }
  return <header className="site-header">
    <a className="skip" href="#contenido">Saltar al contenido</a>
    <div className="shell header-inner">
      <Brand />
      <NavLink className="header-pitch" to="/pitch-hackathon" aria-label="Ver pitch">
        <svg viewBox="0 0 76 58" width="76" height="58" aria-hidden="true" focusable="false">
          <g className="pitch-slate">
            <path fill="var(--wine)" d="M7 17h66v37H7z" />
            <path fill="var(--ink)" stroke="var(--blush)" d="M4 14h66v37H4z" />
            <path fill="currentColor" d="M7 24h60v17H7z" />
            <path fill="var(--ink)" d="m11 27 9 5.5-9 5.5z" />
            <path stroke="var(--ink)" d="M24 24v17" />
            <text x="28" y="37" fill="var(--ink)">PITCH</text>
            <path className="pitch-perforations" d="M8 46h58" stroke="var(--blush)" strokeWidth="2" strokeDasharray="4 4" />
            <g className="pitch-hinge">
              <path fill="var(--paper)" stroke="var(--ink)" d="M3 12h68v9H3z" />
              <path fill="var(--ink)" d="m14 13-5 7h8l5-7zm17 0-5 7h8l5-7zm17 0-5 7h8l5-7zm17 0-5 7h8l2-3v-4z" />
              <circle cx="7" cy="17" r="1.6" fill="var(--ink)" />
            </g>
          </g>
        </svg>
      </NavLink>
      <div className="header-actions">
        <nav className="header-links" aria-label="Principal">
          <NavLink className="header-control" to="/establecimientos" aria-label="Explorar" title="Explorar">
            <Icon name="search" size={18} /><span className="header-label">Explorar</span>
          </NavLink>
          <NavLink className="header-control header-publish" to="/publicar" aria-label="Publicar" title="Publicar">
            <Icon name="plus" size={18} /><span className="header-label">Publicar</span>
          </NavLink>
        </nav>
        <details className="account-menu" ref={profile} onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) event.currentTarget.open = false
        }} onKeyDown={(event) => {
          if (event.key === 'Escape' && event.currentTarget.open) {
            event.currentTarget.open = false
            event.currentTarget.querySelector('summary')?.focus()
          }
        }}>
          <summary className="header-control account-trigger" aria-label={user ? 'Mi perfil' : 'Mi cuenta'}>
            {user ? <Avatar id={account?.avatar_id} alias={account?.alias || user.name} /> : <>
              <Icon className="header-guest-icon" name="person" size={18} />
              <span className="header-label">Mi cuenta</span>
            </>}
            <Icon className="header-chevron" name="chevron" size={14} />
          </summary>
          <div className="account-dropdown" onClick={(event) => {
            if (event.target.closest('a')) profile.current.open = false
          }}>
            <nav aria-labelledby="header-account">
              <p className="eyebrow" id="header-account">Mi cuenta</p>
              {user ? <>
                <NavLink to="/mis-aportaciones"><Icon name="list" /> Mis aportaciones</NavLink>
                <NavLink to="/perfil"><Icon name="edit" /> Editar perfil</NavLink>
                {account?.admin && <NavLink to="/admin/dashboard"><Icon name="admin" /> Administración</NavLink>}
                <button className="account-logout" type="button" disabled={logout.busy} onClick={signOut}>
                  <Icon name="logout" /> {logout.busy ? 'Cerrando sesión…' : 'Cerrar sesión'}
                </button>
                {logout.error && <p className="muted" role="alert">{logout.error}</p>}
              </> : <NavLink to="/login"><Icon name="arrow" /> Iniciar sesión</NavLink>}
            </nav>
          </div>
        </details>
      </div>
    </div>
  </header>
}

export function Footer() {
  return <footer className="site-footer">
    <div className="shell footer-content">
      <div className="colophon"><p>Datos,<br /><em>no estrellas.</em></p></div>
      <nav aria-label="Pie de página" className="footer-index">
        <span className="eyebrow">ÍNDICE DE LA GUÍA</span>
        {[['Explorar establecimientos','/establecimientos'],['Escribir una reseña','/publicar'],['Términos de uso','/terminos'],['Privacidad','/privacidad']].map(([label, to], i) =>
          <Link to={to} key={to}><small aria-hidden="true">0{i + 1}</small>{label}<Icon name="arrow" size={16} /></Link>)}
      </nav>
      <div className="footer-imprint"><Brand /><span className="mono footer-note">DIRECTORIO COLABORATIVO</span><span className="imprint-barcode" aria-hidden="true" /></div>
    </div>
  </footer>
}

export function PageHeading({ label, title }) {
  const split = title.lastIndexOf(' ') + 1
  return <header className="folio-heading">
    <span className="eyebrow">{label}</span>
    <h1 className="page-title">{title.slice(0, split)}<em>{title.slice(split)}</em></h1>
  </header>
}

export function SectionHead({ number, title, description, icon, action }) {
  return <div className="section-head">
    <div>
      {number && <span className="eyebrow">{number}</span>}
      <h2>{icon && <Icon name={icon} size={24} />} {title}</h2>
      {description && <p>{description}</p>}
    </div>{action}
  </div>
}

export function Empty({ title = 'Sin reportes disponibles', description, children, icon = 'list' }) {
  return <div className="empty">
    <span className="empty-mark"><Icon name={icon} size={22} /></span>
    <div><p className="empty-title">{title}</p>{description && <p className="muted">{description}</p>}{children}</div>
  </div>
}

export function Status({ resource, placeholder, children }) {
  if (resource.loading) return <>
    <p className={placeholder ? 'sr-only' : 'loading mono'} role="status">Cargando…</p>
    {placeholder}
  </>
  if (resource.error && !resource.data) return <div className="notice" role="alert"><p>{resource.error.message}</p><button className="text-button underline" onClick={resource.refresh}>Reintentar</button></div>
  return children
}

export function Pagination({ page, hasNext, onPage, pending }) {
  if (page < 2 && !hasNext) return null
  return <nav className="pagination" aria-label="Paginación">
    <button className="button button-outline" disabled={page < 2} aria-disabled={pending || undefined} onClick={() => { if (!pending) onPage(page - 1) }}>Anterior</button>
    <span className="mono">Página {page}</span>
    <button className="button button-outline" disabled={!hasNext} aria-disabled={pending || undefined} onClick={() => { if (!pending) onPage(page + 1) }}>Siguiente</button>
  </nav>
}

export const statuses = {
  pending: 'Pendiente', approved: 'Aprobada', rejected: 'Rechazada', linked: 'Vinculada', published: 'Publicada',
  hidden: 'Oculta', removed: 'Retirada', active: 'Activa', inactive: 'Inactiva', resolved: 'Resuelto', dismissed: 'Desestimado', accepted: 'Aceptada',
}
export const Badge = ({ children }) => <span className="badge">{children}</span>
export const displayDate = (value) => value ? new Intl.DateTimeFormat('es-MX', { day: '2-digit', month: 'short', year: 'numeric', timeZone: 'UTC' }).format(new Date(value)) : '—'
export const currency = (amount, code) => amount == null ? '' : new Intl.NumberFormat('es-MX', { style: 'currency', currency: code || 'MXN', currencyDisplay: 'code' }).format(amount)
export const goBranch = (slug) => `/establecimientos/${slug}`
export const imageUrl = (id) => `/api/images/${id}`

export function Avatar({ id, alias, source, large = false }) {
  const image = source || (id ? `/api/avatars/${id}` : null)
  return <span className={`avatar${large ? ' avatar-large' : ''}`} aria-hidden="true">
    {image ? <img src={image} alt="" /> : (alias?.trim().charAt(0) || '·').toUpperCase()}
  </span>
}

export function MessageForm({ label, onSubmit, onClose }) {
  const [busy, setBusy] = useState(false)
  const [feedback, setFeedback] = useState(null)
  return <form className="inline-form" onSubmit={async (event) => {
    event.preventDefault()
    const message = new FormData(event.currentTarget).get('message')
    setBusy(true)
    try { await onSubmit(message); setFeedback({ ok: true, message: 'Solicitud enviada.' }) }
    catch (error) { setFeedback({ message: error.message }) }
    finally { setBusy(false) }
  }}>
    {feedback && <p className="notice" role={feedback.ok ? 'status' : 'alert'}>{feedback.message}</p>}
    {!feedback?.ok && <label>{label}<textarea name="message" rows={3} minLength={8} maxLength={600} required /></label>}
    <div className="form-actions">
      {!feedback?.ok && <button className="button button-dark" disabled={busy}>{busy ? 'Enviando…' : 'Enviar'}</button>}
      <button type="button" className="button button-outline" onClick={onClose}>Cerrar</button>
    </div>
  </form>
}
