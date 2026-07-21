import { useEffect, useState } from 'react'
import { Edit3, UserCheck, UserX } from 'lucide-react'
import { api } from '../services/api'
import { PageHeader, Toolbar, EmptyState, Badge } from '../app/adminCommon'

export default function AdminCustomers() {
  const [items, setItems] = useState([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)

  const load = async () => {
    setLoading(true)
    try { const { data } = await api.get('/admin/customers'); setItems(Array.isArray(data) ? data : data?.content || []) } catch { setItems([]) }
    finally { setLoading(false) }
  }
  useEffect(() => { load() }, [])

  const filtered = items.filter((c) =>
    !search || c.username?.toLowerCase().includes(search.toLowerCase()) || c.fullName?.toLowerCase().includes(search.toLowerCase())
  )

  const toggleStatus = async (row) => {
    try { await api.put(`/admin/customers/${row.id}/status`); load() }
    catch (err) { alert(err.response?.data?.message || err.message) }
  }

  return (
    <div className="p-6">
      <PageHeader title="Khách hàng" subtitle={`${items.length} tài khoản`} />
      <Toolbar search={search} onSearch={setSearch} />

      {loading ? (
        <div className="card p-12 text-center text-gray-500">Đang tải…</div>
      ) : filtered.length === 0 ? (
        <EmptyState title="Chưa có khách hàng" />
      ) : (
        <div className="card overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-brand-50 text-left text-xs uppercase tracking-wider text-brand-700">
              <tr>
                <th className="px-4 py-3">Họ tên</th>
                <th className="px-4 py-3">Username</th>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">Trạng thái</th>
                <th className="px-4 py-3 text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-100">
              {filtered.map((c) => (
                <tr key={c.id}>
                  <td className="px-4 py-3 font-medium">{c.fullName || '—'}</td>
                  <td className="px-4 py-3 text-gray-600">{c.username}</td>
                  <td className="px-4 py-3 text-gray-600">{c.email || '—'}</td>
                  <td className="px-4 py-3">
                    <Badge tone={c.status === 'ACTIVE' ? 'green' : 'red'}>{c.status}</Badge>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button onClick={() => toggleStatus(c)} className="btn btn-ghost">
                      {c.status === 'ACTIVE' ? <UserX size={14} /> : <UserCheck size={14} />}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
