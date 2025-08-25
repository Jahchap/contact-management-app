import { createContext, useContext, useEffect, useState } from 'react';
import axios from 'axios'
import { getBaseUrl } from '@/utils'

const AuthCtx = createContext(null)
export const useAuth = () => useContext(AuthCtx)

const api = axios.create({
  baseURL: getBaseUrl(),
  withCredentials: false,
})

export function AuthProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem('token'))
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('user')) } catch { return null }
  })
  
  useEffect(() => {
    if (token) api.defaults.headers.common.Authorization = `Bearer ${token}`
    else delete api.defaults.headers.common.Authorization
  }, [token])

  const login = async (email, password) => {
    try {
      const response = await api.post('/auth/login', { email, password })
      const data = response?.data?.data || response?.data
      
      setToken(data.token); setUser(data.user)
      localStorage.setItem('token', data.token)
      localStorage.setItem('user', JSON.stringify(data.user))
    } catch (err) {
      
      return Promise.reject(err)
    }
  }

  const register = async (name, email, password) => {
    try {
      const response = await api.post('/auth/register', { name, email, password })
      const data = response?.data?.data || response?.data
      
      setToken(data.token); setUser(data.user)
      localStorage.setItem('token', data.token)
      localStorage.setItem('user', JSON.stringify(data.user))
    } catch (err) {
      return Promise.reject(err)
    }
  
  }
  
  const logout = () => {
    setToken(null); setUser(null)
    localStorage.removeItem('token'); localStorage.removeItem('user')
  }
  
  // Add a request interceptor
  /* api.interceptors.request.use(function (config) {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  }, (error) => {
    return Promise.reject(error);
  }); */

  // Add a response interceptor
  api.interceptors.response.use(function (response) {
    return response;
  },  (error) => {
    // handle unauthorized access
    if (error?.response?.status === 401) {
      // Redirect to login page or refresh token
      logout()
    }
    return Promise.reject(error);
  });

  return (
    <AuthCtx.Provider value={{ token, user, login, register, logout, api }}>
      {children}
    </AuthCtx.Provider>
  )
}
