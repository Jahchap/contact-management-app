import { getImageUrl } from '@/utils'

export default function Row({ c, onDelete, onEdit }) {
  return (
    <tr>
      <td><img src={getImageUrl(c.photo, '40')} width="40" height="40" style={{borderRadius:6}}/></td>
      <td>{c.name}</td>
      <td>{c.email || '-'}</td>
      <td>{c.phone || '-'}</td>
      <td>{new Date(c.createdAt).toLocaleString()}</td>
      <td>
        <button onClick={()=>onEdit(c)}>Edit</button>
        <button className="danger mt-2" onClick={()=>onDelete(c)}>Delete</button>
      </td>
    </tr>
  )
}