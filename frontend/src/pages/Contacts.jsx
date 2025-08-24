import { useEffect, useMemo, useState } from 'react'
import { ToastContainer } from 'react-toastify';
import { useAuth } from '@/state/AuthContext.jsx'
import ContactForm from '@/components/ContactForm.jsx'
import ContactTable from '@/components/ContactTable.jsx'
import LoadingSpinner from '@/components/LoadingSpinner'
import { baseToast } from '@/utils'

const TOAST_CONSTANTS = {
  updated: "Updated",
  added: "Added",
  deleted: "Deleted"
}

export default function Contacts() {
  const { api, user, token, logout } = useAuth()
  const [items, setItems] = useState([])
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(false)
  const [query, setQuery] = useState({ search: '', sortBy: 'createdAt', order: 'DESC', limit: 10, offset: 0 })
  const pages = useMemo(()=> Math.ceil(total / query.limit) || 1, [total, query.limit])

  const fetchData = async (toastMessage="") => {
    setLoading(true)
    try {
      const { data } = await api.get('/contacts', { params: query })
      setItems(data.items); setTotal(data.total)
      if(toastMessage) {
        const isDelete = toastMessage === TOAST_CONSTANTS.deleted      
        baseToast({
          message: `Contact ${toastMessage}`, 
          icon: isDelete? '❌':'✅',
          type: isDelete? 'error': 'success'
        })
      }
    } catch(err) {
      const message = err?.response?.data?.message || err?.message || 'Failed to load contacts.'
      baseToast({
        message, 
        icon: '❌',
        type: 'error'
      })
    }
    finally {      
      setLoading(false)
    }
  }

  useEffect(() => {
    if(token)  setTimeout(fetchData, 50)
    else logout()
  }, [query.offset, query.order, query.sortBy, query.limit, user, token])

  const onDelete = async (c) => {
    await api.delete(`/contacts/${c.id}`)
    fetchData(TOAST_CONSTANTS.deleted)
  }

  return (
    <>
      <div className="card">
        <ContactForm onSuccess={() => fetchData(TOAST_CONSTANTS.added)}/>
      </div>

      <div className="card">
        <div className="toolbar">
          <input
            placeholder="Search name/email..."
            value={query.search}
            onChange={e=>setQuery(q=>({...q, search:e.target.value, offset:0}))}
            onKeyDown={e=>{ if (e.key==='Enter') fetchData() }}
          />
          <select value={query.sortBy} onChange={e=>setQuery(q=>({...q, sortBy:e.target.value}))}>
            <option value="createdAt">Created</option>
            <option value="name">Name</option>
            <option value="email">Email</option>
          </select>
          <select value={query.order} onChange={e=>setQuery(q=>({...q, order:e.target.value}))}>
            <option value="DESC">Desc</option>
            <option value="ASC">Asc</option>
          </select>
          <select value={query.limit} onChange={e=>setQuery(q=>({...q, limit:parseInt(e.target.value), offset:0}))}>
            <option value="5">5</option>
            <option value="10">10</option>
            <option value="20">20</option>
          </select>
          <button onClick={ ()=>fetchData() } disabled={loading}>{loading ? <LoadingSpinner /> : 'Reload'}</button>
        </div>

        <ContactTable items={items} onDelete={onDelete} onUpdated={() => fetchData(TOAST_CONSTANTS.updated)} />
        <div className="pagination">
          <button disabled={query.offset===0} onClick={()=>setQuery(q=>({...q, offset: Math.max(0, q.offset-q.limit)}))}>Prev</button>
          <span>{Math.floor(query.offset/query.limit)+1} / {pages}</span>
          <button disabled={(query.offset+query.limit)>=total} onClick={()=>setQuery(q=>({...q, offset: q.offset+q.limit}))}>Next</button>
        </div>
      </div>
    </>
  )
}
