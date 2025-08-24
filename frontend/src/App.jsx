import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom'
import { ToastContainer } from 'react-toastify';
import { useAuth } from '@/state/AuthContext.jsx'

export default function App() {
  const { user, logout } = useAuth()
  const nav = useNavigate()
  const loc = useLocation()

  const onLogout = () => {
    logout()
    nav('/login')
  }

  const authed = !!user

  return (
    <div className="container">
      <header className="header">
        <Link to="/" className="brand">Contacts</Link>
        <div className="spacer" />
        {authed ? (
          <div className="user">
            <span>{user?.name} ({user?.role})</span>
            <button onClick={onLogout}>Logout</button>
          </div>
        ) : (
          <nav className="nav">
            {loc.pathname !== '/login' && <Link to="/login" className="btn-link">Login</Link>}
            {loc.pathname !== '/register' && <Link to="/register" className="btn-link">Register</Link>}
          </nav>
        )}
      </header>
      <ToastContainer />
      <Outlet />
    </div>
  )
}
