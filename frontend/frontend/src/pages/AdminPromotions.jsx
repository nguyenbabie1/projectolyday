import { useEffect, useState } from 'react'
import { Ticket, Copy } from 'lucide-react'
import { api } from '../services/api'
import { PageHeader, EmptyState, Modal, AddButton, Badge } from '../app/adminCommon'

const fmt = (n) => Number(n || 0).toLocaleString('vi-VN') + ' đ'

const blank = {
  code: '',
  name: '',
  description: '',
  type: 'PERCENT',
  value: 10,
  minOrderAmount: 0,
  startDate: '',
  endDate: '',
  status: 'ACTIVE',
}

export default function AdminPromotions() {
  const [items, setItems] = useState([])
  const [open, setOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [loading, setLoading] = useState(true)

  const load = async () => {
    setLoading(true)
    try { const { data } = await api.get('/admin/promotions'); setItems(data?.content || data || []) } catch { setItems([]) }
    finally { setLoading(false) }
  }
  useEffect(() => { load() }, [])

  const onCreate = () => { setEditing({ ...blank }); setOpen(true) }
  const submit = async (e) => {
    e.preventDefault()
    try {
      await api.post('/admin/promotions', editing)
      setOpen(false); load()
    } catch (err) { alert(err.response?.data?.message || err.message) }
  }

  return (
    <div className="p-6">
      <PageHeader
        title="Khuyến mãi"
        subtitle={`${items.length} chương trình`}
        action={<AddButton onClick={onCreate} />}
      />

      {loading ? (
        <div className="card p-12 text-center text-gray-500">Đang tải…</div>
      ) : items.length === 0 ? (
        <EmptyState title="Chưa có chương trình khuyến mãi" />
      ) : (
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {items.map((p) => (
            <div key={p.id} className="card relative overflow-hidden p-5">
              <div className="absolute inset-y-0 left-0 w-1.5 bg-brand-500" />
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-lg font-bold text-brand-800">{p.name}</p>
                  <button
                    onClick={() => navigator.clipboard?.writeText(p.code)}
                    className="mt-1 inline-flex items-center gap-1 rounded-md bg-brand-100 px-2 py-0.5 text-xs font-mono text-brand-700 hover:bg-brand-200"
                  >
                    <Ticket size={12} /> {p.code} <Copy size={10} />
                  </button>
                </div>
                <Badge tone="green">{p.status}</Badge>
              </div>
              <p className="mt-3 text-sm text-gray-600">{p.description || '—'}</p>
              <div className="mt-4 grid grid-cols-2 gap-2 text-sm">
                <div>
                  <p className="text-xs text-gray-500">Loại</p>
                  <p className="font-semibold">{p.type === 'PERCENT' ? `Giảm ${p.value}%` : `Giảm ${fmt(p.value)}`}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Đơn tối thiểu</p>
                  <p className="font-semibold">{fmt(p.minOrderAmount)}</p>
                </div>
                <div className="col-span-2">
                  <p className="text-xs text-gray-500">Thời gian</p>
                  <p className="font-medium">
                    {p.startDate ? new Date(p.startDate).toLocaleDateString('vi-VN') : '—'} → {p.endDate ? new Date(p.endDate).toLocaleDateString('vi-VN') : '—'}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal open={open} onClose={() => setOpen(false)} title="Tạo khuyến mãi">
        {editing && (
          <form onSubmit={submit} className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <label className="space-y-1"><span className="label">Mã</span>
                <input className="input" required value={editing.code} onChange={(e) => setEditing({ ...editing, code: e.target.value.toUpperCase() })} />
              </label>
              <label className="space-y-1"><span className="label">Tên</span>
                <input className="input" required value={editing.name} onChange={(e) => setEditing({ ...editing, name: e.target.value })} />
              </label>
            </div>
            <label className="space-y-1"><span className="label">Mô tả</span>
              <input className="input" value={editing.description} onChange={(e) => setEditing({ ...editing, description: e.target.value })} />
            </label>
            <div className="grid grid-cols-2 gap-3">
              <label className="space-y-1"><span className="label">Loại</span>
                <select className="input" value={editing.type} onChange={(e) => setEditing({ ...editing, type: e.target.value })}>
                  <option value="PERCENT">Phần trăm (%)</option>
                  <option value="FIXED">Cố định (VNĐ)</option>
                </select>
              </label>
              <label className="space-y-1"><span className="label">Giá trị</span>
                <input type="number" className="input" value={editing.value} onChange={(e) => setEditing({ ...editing, value: Number(e.target.value) })} />
              </label>
            </div>
            <label className="space-y-1"><span className="label">Đơn tối thiểu (VNĐ)</span>
              <input type="number" className="input" value={editing.minOrderAmount} onChange={(e) => setEditing({ ...editing, minOrderAmount: Number(e.target.value) })} />
            </label>
            <div className="grid grid-cols-2 gap-3">
              <label className="space-y-1"><span className="label">Bắt đầu</span>
                <input type="date" className="input" value={editing.startDate} onChange={(e) => setEditing({ ...editing, startDate: e.target.value })} />
              </label>
              <label className="space-y-1"><span className="label">Kết thúc</span>
                <input type="date" className="input" value={editing.endDate} onChange={(e) => setEditing({ ...editing, endDate: e.target.value })} />
              </label>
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
