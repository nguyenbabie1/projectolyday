import { useEffect, useState } from 'react'
import { Edit3, Trash2 } from 'lucide-react'
import { api } from '../services/api'
import { PageHeader, Toolbar, EmptyState, Modal, Badge, AddButton } from '../app/adminCommon'

const fmt = (n) => Number(n || 0).toLocaleString('vi-VN') + ' đ'

export default function AdminSizes() {
  const [items, setItems] = useState([])
  const [search, setSearch] = useState('')
  const [open, setOpen] = useState(false)
  const [editing, setEditing] = useState(null)

  const load = async () => {
    try { const { data } = await api.get('/sizes'); setItems(data || []) } catch { setItems([]) }
  }
  useEffect(() => { load() }, [])

  const filtered = items.filter((c) => c.name?.toLowerCase().includes(search.toLowerCase()))
  const onCreate = () => { setEditing({ name: '', extraPrice: 0, status: 'ACTIVE' }); setOpen(true) }
  const onEdit = (row) => { setEditing({ ...row }); setOpen(true) }
  const onDelete = async (id) => {
    if (!confirm('Xóa size này?')) return
    await api.delete(`/admin/sizes/${id}`).catch(() => {})
    load()
  }

  const submit = async (e) => {
    e.preventDefault()
    const payload = { ...editing, extraPrice: Number(editing.extraPrice) || 0 }
    try {
      if (editing.id) await api.put(`/admin/sizes/${editing.id}`, payload)
      else await api.post('/admin/sizes', payload)
    } catch (err) { alert(err.response?.data?.message || err.message) }
    setOpen(false); load()
  }

  return (
    <div className="p-6">
      <PageHeader title="Size" subtitle={`${items.length} kích cỡ`} action={<AddButton onClick={onCreate} />} />
      <Toolbar search={search} onSearch={setSearch} />

      {filtered.length === 0 ? (
        <EmptyState title="Chưa có size" />
      ) : (
        <div className="card overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-brand-50 text-left text-xs uppercase tracking-wider text-brand-700">
              <tr>
                <th className="px-4 py-3">Tên</th>
                <th className="px-4 py-3">Phụ thu</th>
                <th className="px-4 py-3">Trạng thái</th>
                <th className="px-4 py-3 text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-100">
              {filtered.map((s) => (
                <tr key={s.id}>
                  <td className="px-4 py-3 font-medium">{s.name}</td>
                  <td className="px-4 py-3 text-gray-600">+{fmt(s.extraPrice)}</td>
                  <td className="px-4 py-3"><Badge tone={s.status === 'ACTIVE' ? 'green' : 'gray'}>{s.status}</Badge></td>
                  <td className="px-4 py-3 text-right">
                    <button onClick={() => onEdit(s)} className="btn btn-ghost"><Edit3 size={14} /></button>
                    <button onClick={() => onDelete(s.id)} className="btn btn-ghost text-red-600"><Trash2 size={14} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Modal open={open} onClose={() => setOpen(false)} title={editing?.id ? 'Sửa size' : 'Thêm size'}>
        {editing && (
          <form onSubmit={submit} className="space-y-3">
            <label className="space-y-1"><span className="label">Tên</span>
              <input className="input" required value={editing.name} onChange={(e) => setEditing({ ...editing, name: e.target.value })} />
            </label>
            <label className="space-y-1"><span className="label">Phụ thu (VNĐ)</span>
              <input type="number" className="input" value={editing.extraPrice} onChange={(e) => setEditing({ ...editing, extraPrice: e.target.value })} />
            </label>
            <label className="space-y-1"><span className="label">Trạng thái</span>
              <select className="input" value={editing.status} onChange={(e) => setEditing({ ...editing, status: e.target.value })}>
                <option value="ACTIVE">ACTIVE</option>
                <option value="INACTIVE">INACTIVE</option>
              </select>
            </label>
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setOpen(false)} className="btn btn-outline">Hủy</button>
              <button className="btn btn-primary">Lưu</button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  )
}
