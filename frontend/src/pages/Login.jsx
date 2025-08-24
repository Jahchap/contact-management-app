import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '@/state/AuthContext'
import LoadingSpinner from '@/components/LoadingSpinner'
import PasswordInput from '@/components/PasswordInput'
import { baseToast } from '@/utils'

export default function Login() {
  const { login } = useAuth()
  const nav = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState([])
  const [loading, setLoading] = useState(false)

  const onSubmit = async (e) => {
    e.preventDefault()
    setLoading(true); setError([])
    try {
      await login(email, password)
      nav('/')
      baseToast({
        message: 'Login Successful', 
        icon: '✅',
        type: 'success'
      })
    } catch (e) {
      const message = e.response?.data?.message || ['Failed to login']
      setError( Array.isArray(message)? message: [message])
    } finally { setLoading(false) }
  }

  return (
    <div className="card narrow">
      <h1>Login</h1>
      { error.length > 0 && 
        <ul className="error mt-2" >
          {error.map(err => <li key={err} className="text-red-500">{err}</li>)}
        </ul> 
      }
      <form onSubmit={onSubmit}>
        <label>Email</label>
        <input value={email} onChange={e=>setEmail(e.target.value)} required type="email" />
        <label>Password</label>
        <PasswordInput value={password} setValue={setPassword} />
        <button className="mt-2" disabled={loading}>{loading ? <LoadingSpinner /> : 'Login'}</button>
      </form>
      <p className="muted">Don&apos;t have an account? <Link to="/register">Register</Link></p>
    </div>
  )
}