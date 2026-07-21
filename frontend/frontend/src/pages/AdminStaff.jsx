import { useEffect, useState } from 'react'
import { Edit3, UserCheck, UserX, Shield } from 'lucide-react'
import { api } from '../services/api'
import { PageHeader, Toolbar, EmptyState, Badge, AddButton, Modal, SelectField } from '../app/adminCommon'

const ROLES = ['STAFF', 'ADMIN']
const STATUSES = [
  { value: 'ACTIVE', label: 'Hoạt động' },
  { value: 'INACTIVE', label: 'Tạm khóa' },
]

export default function AdminStaff() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(0)
  const [total, setTotal] = useState(0)
  const size = 10

  const [open, setOpen] = useState(false)
  const [editing, setEditing] = useState(null)

  const load = async () => {
    setLoading(true)
    try {
      const { data } = await api.get('/admin/staff', { params: { keyword: search, page, size } })
      setItems(data?.content || [])
      setTotal(data?.totalElements || 0)
    } catch { setItems([]); setTotal(0) }
    finally { setLoading(false) }
  }
  useEffect(() => { load() }, [page, size])

  const totalPages = Math.max(1, Math.ceil(total / size))

  const onCreate = () => {
    setEditing({
      username: '',
      fullName: '',
      password: '',
      email: '',
      phone: '',
      roleName: 'STAFF',
      status: 'ACTIVE',
    })
    setOpen(true)
  }
  const onEdit = (row) => {
    setEditing({
      id: row.id,
      username: row.username || '',
      fullName: row.fullName || '',
      email: row.email || '',
      phone: row.phone || '',
      roleName: row.roleName || 'STAFF',
      status: row.status || 'ACTIVE',
    })
    setOpen(true)
  }
  const toggleStatus = async (row) => {
    const next = row.status === 'ACTIVE' ? 'INACTIVE' : 'ACTIVE'
    try {
      await api.put(`/admin/staff/${row.id}/status`, { status: next })
      load()
    } catch (err) { alert(err.response?.data?.message || err.message) }
  }

  const submit = async (e) => {
    e.preventDefault()
    try {
      const { id, password, ...rest } = editing
      if (id) {
        await api.put(`/admin/staff/${id}`, rest)
      } else {
        if (!password) { alert('Vui lòng nhập mật khẩu'); return }
        await api.post('/admin/staff', { ...rest, password })
      }
      setOpen(false)
      load()
    } catch (err) { alert(err.response?.data?.message || err.message) }
  }

  return (
    <div className="p-6">
      <PageHeader
        title="Nhân viên"
        subtitle={`${total} tài khoản trong hệ thống`}
        action={<AddButton onClick={onCreate} />}
      />
      <Toolbar search={search} onSearch={(v) => { setSearch(v); setPage(0) }} />

      {loading ? (
        <div className="card p-12 text-center text-gray-500">Đang tải…</div>
      ) : items.length === 0 ? (
        <EmptyState title="Chưa có nhân viên" hint="Bấm Thêm để tạo tài khoản đầu tiên." />
      ) : (
        <div className="card overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-brand-50 text-left text-xs uppercase tracking-wider text-brand-700">
              <tr>
                <th className="px-4 py-3">Họ tên</th>
                <th className="px-4 py-3">Username</th>
                <th className="px-4 py-3">Vai trò</th>
                <th className="px-4 py-3">Trạng thái</th>
                <th className="px-4 py-3 text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-100">
              {items.map((c) => (
                <tr key={c.id} className="hover:bg-brand-50/50">
                  <td className="px-4 py-3 font-medium">{c.fullName || '—'}</td>
                  <td className="px-4 py-3 text-gray-600">{c.username}</td>
                  <td className="px-4 py-3">
                    <Badge tone={c.roleName === 'ADMIN' ? 'brand' : 'blue'}>
                      {c.roleName === 'ADMIN' ? 'Quản trị' : c.roleName === 'STAFF' ? 'Nhân viên' : c.roleName || '—'}
                    </Badge>
                  </td>
                  <td className="px-4 py-3">
                    <Badge tone={c.status === 'ACTIVE' ? 'green' : 'red'}>{c.status === 'ACTIVE' ? 'Hoạt động' : 'Tạm khóa'}</Badge>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button onClick={() => onEdit(c)} className="btn btn-ghost"><Edit3 size={14} /></button>
                    <button onClick={() => toggleStatus(c)} className="btn btn-ghost text-red-600">
                      {c.status === 'ACTIVE' ? <UserX size={14} /> : <UserCheck size={14} />}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className="flex items-center justify-center gap-2 pt-3">
        <button disabled={page === 0} onClick={() => setPage(Math.max(0, page - 1))} className="btn btn-outline disabled:opacity-50">
          ← Trước
        </button>
        <span className="text-sm text-gray-600">Trang {page + 1} / {totalPages}</span>
        <button
          disabled={page + 1 >= totalPages}
          onClick={() => setPage(page + 1)}
          className="btn btn-outline disabled:opacity-50"
        >
          Sau →
        </button>
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title={editing?.id ? 'Sửa nhân viên' : 'Thêm nhân viên'}>
        {editing && (
          <form onSubmit={submit} className="space-y-3">
            {!editing.id && (
              <label className="space-y-1">
                <span className="label">Mật khẩu <span className="text-red-500">*</span></span>
                <input className="input" type="password" required minLength={6} value={editing.password || ''} onChange={(e) => setEditing({ ...editing, password: e.target.value })} placeholder="Ít nhất 6 ký tự" />
              </label>
            )}
            <div className="grid grid-cols-2 gap-3">
              <label className="space-y-1"><span className="label">Username <span className="text-red-500">*</span></span>
                <input className="input" required value={editing.username} onChange={(e) => setEditing({ ...editing, username: e.target.value })} />
              </label>
              <label className="space-y-1"><span className="label">Họ tên <span className="text-red-500">*</span></span>
                <input className="input" required value={editing.fullName} onChange={(e) => setEditing({ ...editing, fullName: e.target.value })} />
              </label>
            </div>
            <label className="space-y-1"><span className="label">Email</span>
              <input className="input" type="email" value={editing.email || ''} onChange={(e) => setEditing({ ...editing, email: e.target.value })} />
            </label>
            <label className="space-y-1"><span className="label">Số điện thoại</span>
              <input className="input" value={editing.phone || ''} onChange={(e) => setEditing({ ...editing, phone: e.target.value })} />
            </label>
            <div className="grid grid-cols-2 gap-3">
              <SelectField label="Vai trò" value={editing.roleName} onChange={(v) => setEditing({ ...editing, roleName: v })}>
                {ROLES.map(r => <option key={r} value={r}>{r === 'ADMIN' ? 'Quản trị' : 'Nhân viên'}</option>)}
              </SelectField>
              <SelectField label="Trạng thái" value={editing.status} onChange={(v) => setEditing({ ...editing, status: v })}>
                {STATUSES.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
              </SelectField>
            </div>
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
