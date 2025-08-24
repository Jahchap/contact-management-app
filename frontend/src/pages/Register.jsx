import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '@/state/AuthContext'
import LoadingSpinner from '@/components/LoadingSpinner'
import PasswordInput from '@/components/PasswordInput'
import { baseToast } from '@/utils'

export default function Register() {
  const { register } = useAuth()
  const nav = useNavigate()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState([])
  const [loading, setLoading] = useState(false)

  const onSubmit = async (e) => {
    e.preventDefault()
    setLoading(true); setError([])
    try {
      await register(name, email, password)
      nav('/')
      baseToast({
        message: 'Registered Successfully', 
        icon: '✅',
        type: 'success'
      })
    } catch (e) {
      const message = e.response?.data?.message || ['Failed to register']
      setError( Array.isArray(message)? message: [message])
    } finally { setLoading(false) }
  }

  return (
    <div className="card narrow">
      <h1>Create account</h1>
      { error.length > 0 && 
        <ul className="error mt-2" >
          {error.map(err => <li key={err} className="text-red-500">{err}</li>)}
        </ul> 
      }
      <form onSubmit={onSubmit}>
        <label>Name</label>
        <input value={name} onChange={e=>setName(e.target.value)} required minLength={2} />
        <label>Email</label>
        <input value={email} onChange={e=>setEmail(e.target.value)} required type="email" />
        <label>Password</label>
        <PasswordInput value={password} setValue={setPassword} />
        <button className="mt-2" disabled={loading}>{loading ? <LoadingSpinner /> : 'Register'}</button>
      </form>
      <p className="muted">Have an account? <Link to="/login">Login</Link></p>
    </div>
  )
}
