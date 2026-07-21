import { useEffect, useState } from 'react'
import { Plus, ArrowDown, ArrowUp, Boxes } from 'lucide-react'
import { api } from '../services/api'
import { PageHeader, EmptyState, Modal, AddButton } from '../app/adminCommon'

export default function AdminInventory() {
  const [items, setItems] = useState([])
  const [products, setProducts] = useState([])
  const [open, setOpen] = useState(false)
  const [form, setForm] = useState({ productId: '', type: 'IN', quantity: '', note: '' })
  const [loading, setLoading] = useState(true)

  const load = async () => {
    setLoading(true)
    try {
      const { data } = await api.get('/admin/inventory')
      setItems(data?.content || data || [])
    } catch { setItems([]) }
    finally { setLoading(false) }
  }
  useEffect(() => {
    load()
    api.get('/products', { params: { size: 100 } })
      .then((r) => setProducts(r.data?.content || r.data || []))
      .catch(() => {})
  }, [])

  const submit = async (e) => {
    e.preventDefault()
    const payload = {
      productId: Number(form.productId),
      type: form.type,
      quantity: Number(form.quantity),
      note: form.note,
    }
    try {
      await api.post('/admin/inventory-transactions', payload)
      setOpen(false); setForm({ productId: '', type: 'IN', quantity: '', note: '' })
      load()
    } catch (err) { alert(err.response?.data?.message || err.message) }
  }

  return (
    <div className="p-6">
      <PageHeader
        title="Tồn kho"
        subtitle={`${items.length} giao dịch gần đây`}
        action={
          <button onClick={() => setOpen(true)} className="btn btn-primary">
            <Plus size={14} /> Tạo phiếu
          </button>
        }
      />

      {loading ? (
        <div className="card p-12 text-center text-gray-500">Đang tải…</div>
      ) : items.length === 0 ? (
        <EmptyState title="Chưa có giao dịch kho" hint="Tạo phiếu nhập/xuất để theo dõi tồn kho." />
      ) : (
        <div className="card overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-brand-50 text-left text-xs uppercase tracking-wider text-brand-700">
              <tr>
                <th className="px-4 py-3">Sản phẩm</th>
                <th className="px-4 py-3">Loại</th>
                <th className="px-4 py-3">Số lượng</th>
                <th className="px-4 py-3">Thời gian</th>
                <th className="px-4 py-3">Ghi chú</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-100">
              {items.map((it) => (
                <tr key={it.id}>
                  <td className="px-4 py-3 font-medium">{it.productName || it.product?.name || `#${it.productId}`}</td>
                  <td className="px-4 py-3">
                    <span className={`badge ${it.type === 'IN' ? 'badge-green' : 'badge-amber'}`}>
                      {it.type === 'IN' ? <ArrowDown size={10} /> : <ArrowUp size={10} />}
                      {' '}{it.type}
                    </span>
                  </td>
                  <td className="px-4 py-3 font-semibold">{it.quantity}</td>
                  <td className="px-4 py-3 text-gray-600">{it.createdAt ? new Date(it.createdAt).toLocaleString('vi-VN') : '—'}</td>
                  <td className="px-4 py-3 text-gray-600">{it.note || '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Modal open={open} onClose={() => setOpen(false)} title="Tạo phiếu kho">
        <form onSubmit={submit} className="space-y-3">
          <label className="space-y-1"><span className="label">Sản phẩm</span>
            <select className="input" required value={form.productId} onChange={(e) => setForm({ ...form, productId: e.target.value })}>
              <option value="">— Chọn —</option>
              {products.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
            </select>
          </label>
          <div className="grid grid-cols-2 gap-3">
            <label className="space-y-1"><span className="label">Loại</span>
              <select className="input" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
                <option value="IN">Nhập kho</option>
                <option value="OUT">Xuất kho</option>
              </select>
            </label>
            <label className="space-y-1"><span className="label">Số lượng</span>
              <input type="number" className="input" required value={form.quantity} onChange={(e) => setForm({ ...form, quantity: e.target.value })} />
            </label>
          </div>
          <label className="space-y-1"><span className="label">Ghi chú</span>
            <input className="input" value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} />
          </label>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setOpen(false)} className="btn btn-outline">Hủy</button>
            <button className="btn btn-primary">Lưu</button>
          </div>
        </form>
      </Modal>
    </div>
  )
}
