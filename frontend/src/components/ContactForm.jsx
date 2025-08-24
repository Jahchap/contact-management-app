import { useState, useEffect } from 'react'
import { getPlaceholderImage, getImageUrl  } from '@/utils'
import { useAuth } from '@/state/AuthContext.jsx'
import LoadingSpinner from "./LoadingSpinner"

export default function ContactForm({ onSubmit, onSuccess, initial, resetInitial=undefined }) {
  const [name, setName] = useState(initial?.name || '')
  const [email, setEmail] = useState(initial?.email || '')
  const [phone, setPhone] = useState(initial?.phone || '')
  const [photo, setPhoto] = useState(null)
  const [preview, setPreview] = useState(initial?.photo || '')
  const [id, setId] = useState(initial?.id || null)
  const [errors, setErrors] = useState([])
  const [isSubmitting, setIsSubmitting] = useState(false)
  
  const { api } = useAuth()

  const reset = () => {
    if(resetInitial && typeof resetInitial === 'function') {
      resetInitial()
      return
    }
    setId(null); setName(''); setEmail(''); setPhone(''); setPhoto(null); setPreview('')
  }

  
  const onCreateOrUpdate = async (payload, id) => {
    const fd = new FormData()
    for (const [k, v] of Object.entries(payload)) {
      if (v !== undefined && v !== null && v !== '') fd.append(k, v)
    }
    
    setIsSubmitting(true)
    errors.length && setErrors([])
    let method = "POST"
    let url = '/contacts'
    if(id){
      method = "PUT"
      url += `/${id}`
    }
    
    try {
      await api({ method, url, data: fd })
      errors.length && setErrors([])
      onSuccess()
      reset()
    } catch(err) {
      console.log({err})
       const message = err.response?.data?.message || [`Failed to ${id? 'update': 'add'} contact.`]
       if(Array.isArray(message) && message?.length) setErrors(message)
    } finally {
      setIsSubmitting(false)
    }
  }

  const onFile = (e) => {
    const file = e.target.files?.[0]
    setPhoto(file || null)
    if (file) setPreview(URL.createObjectURL(file))
  }

  const submit = async (e) => {
    e.preventDefault()
    onCreateOrUpdate({ name, email, phone, photo }, id)
  }

  return (
    <>

    <form onSubmit={submit} className="grid2">
      <div>
        <h2 style={{marginTop:0}}>{id ? 'Edit contact' : 'Add contact'}</h2>
        { 
          errors.length > 0 && 
          <ul className="error mt-2">
            {errors.map(err => <li key={err} className="text-red-500">{err}</li>)}
          </ul> 
        }
        <label>Name</label>
        <input value={name} onChange={e=>setName(e.target.value)} required />
        <label>Email</label>
        <input type="email" value={email} onChange={e=>setEmail(e.target.value)} />
        <label>Phone</label>
        <input value={phone} onChange={e=>setPhone(e.target.value)} />
        <div className="actions">
          <button disabled={isSubmitting} className="disabled:opacity-50 disabled:cursor-not-allowed disabled:bg-gray-400">
            {
              !isSubmitting? `${id ? 'Update' : 'Add'} Contact`:
              <LoadingSpinner />
            }
          </button>
          {id && <button type="button" onClick={reset}>Cancel</button>}
        </div>
      </div>
      <div>
        <label>Photo</label>
        <input type="file" accept="image/*" onChange={onFile} className="cursor-pointer" />
        <div className="preview">
          <img src={preview ? (preview.startsWith('blob') ? preview : getImageUrl(preview, '120') ): getPlaceholderImage('120')} width="120" height="120" style={{borderRadius:8}}/>
        </div>
      </div>
    </form>
    </>
  )
}
