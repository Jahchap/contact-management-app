import { useState } from 'react'
import ContactForm from './ContactForm'
import Row from './Row'
import BaseModal from './BaseModal'

export default function ContactTable({ items, onDelete, onUpdated }) {
  const [editing, setEditing] = useState(null)
  const [isDelete, setIsDelete] = useState(false)
  const [deleteName, setDeleteName] = useState('')

  const onEdit = (c) => setEditing(c)
  const confirmDelete = (payload) => {
    setEditing(() => {
      setIsDelete(true)
      setDeleteName(payload.name)
      return payload
    })
  }
  
  const deletePopupButtonsHandler = (isConfirm=false) => {
    isConfirm && onDelete(editing)
    setEditing(null)
    setIsDelete(false)
  }

  return (
    <>
      <BaseModal isOpen={!!editing && !isDelete} onClose={()=> setEditing(null)} showAction={false}>
        <div className="w-full h-full" style={{marginBottom:12}}>
          <ContactForm onSuccess={onUpdated} initial={editing} resetInitial={() => setEditing(null)} className="w-full h-full"/>
        </div>
      </BaseModal>
      <BaseModal 
        isOpen={!!editing && isDelete} 
        onClose={()=> {setEditing(null), setIsDelete(false)}} 
        showAction={true} 
        isFullScreen={false}
        onConfirm={() => { deletePopupButtonsHandler(true) }} 
        onCancel={() => deletePopupButtonsHandler()}
        confirmClass="danger"
        cancelClass=""
        reverseActionButtons
      >
        <div>Delete { deleteName }?</div>
      </BaseModal>
      <div className="table-wrap">
        <table>
          <thead>
            <tr><th>Photo</th><th>Name</th><th>Email</th><th>Phone</th><th>Created</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {items.map(c => <Row key={c.id} c={c} onDelete={confirmDelete} onEdit={onEdit} />)}
            {items.length === 0 && <tr><td colSpan="6" style={{textAlign:'center'}}>No contacts</td></tr>}
          </tbody>
        </table>
      </div>
    </>
  )
}
