import { useEffect, useMemo, useState } from 'react'
import {
  Receipt, Search, ChevronDown, Coffee, X, User, Phone, MapPin,
  CheckCircle2, ChefHat, PackageCheck, XCircle, Hourglass, RefreshCcw, FileText,
} from 'lucide-react'
import { api } from '../services/api'

const fmt = (n) => Number(n || 0).toLocaleString('vi-VN') + ' đ'

const STATUS = {
  PENDING:   { label: 'Chờ xác nhận',   className: 'badge-amber',   icon: Hourglass,    tone: 'text-amber-700 bg-amber-50 border-amber-200' },
  CONFIRMED: { label: 'Đã nhận đơn',    className: 'badge-blue',    icon: CheckCircle2, tone: 'text-blue-700 bg-blue-50 border-blue-200' },
  PREPARING: { label: 'Đang pha chế',   className: 'badge-blue',    icon: ChefHat,      tone: 'text-indigo-700 bg-indigo-50 border-indigo-200' },
  READY:     { label: 'Sẵn sàng giao',  className: 'badge-brand',   icon: PackageCheck, tone: 'text-brand-700 bg-brand-50 border-brand-200' },
  COMPLETED: { label: 'Hoàn tất',       className: 'badge-green',   icon: CheckCircle2, tone: 'text-emerald-700 bg-emerald-50 border-emerald-200' },
  CANCELLED: { label: 'Đã hủy',         className: 'badge-red',     icon: XCircle,      tone: 'text-red-700 bg-red-50 border-red-200' },
}

const ORDER_TYPE = {
  DINE_IN:  { label: 'Tại quán' },
  TAKEAWAY: { label: 'Mang đi' },
  DELIVERY: { label: 'Giao tận nơi' },
}

function ProductImage({ url, name }) {
  if (url && (url.startsWith('http://') || url.startsWith('https://') || url.startsWith('/uploads/') || url.startsWith('data:'))) {
    return <img src={url} alt={name} className="h-full w-full rounded-lg object-cover" />
  }
  return (
    <div className="grid h-full w-full place-items-center rounded-lg bg-gradient-to-br from-brand-100 to-brand-50 text-brand-400">
      <Coffee size={14} />
    </div>
  )
}

export default function PosOrders() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [statusFilter, setStatusFilter] = useState('')
  const [keyword, setKeyword] = useState('')
  const [selected, setSelected] = useState(null)
  const [detailLoading, setDetailLoading] = useState(false)
  const [toast, setToast] = useState(null)
  const [actionId, setActionId] = useState(null)

  const load = () => {
    setLoading(true)
    api.get('/pos/orders', { params: { status: statusFilter || undefined, keyword: keyword || undefined } })
      .then((r) => setOrders(r.data?.content || r.data?.items || r.data || []))
      .catch(() => setOrders([]))
      .finally(() => setLoading(false))
  }

  useEffect(() => { load() }, [statusFilter])

  const counts = useMemo(() => {
    const map = { PENDING: 0, CONFIRMED: 0, PREPARING: 0, READY: 0 }
    for (const o of orders) {
      if (map[o.status] !== undefined) map[o.status]++
    }
    return map
  }, [orders])

  const showToast = (type, message) => {
    setToast({ type, message })
    setTimeout(() => setToast(null), 2200)
  }

  const accept = async (id) => {
    setActionId(id)
    try {
      await api.put(`/pos/orders/${id}/accept`)
      showToast('success', 'Đã nhận đơn')
      load()
      if (selected?.id === id) refreshDetail(id)
    } catch (err) {
      showToast('error', err.response?.data?.message || err.message)
    } finally {
      setActionId(null)
    }
  }

  const updateStatus = async (id, status) => {
    setActionId(id)
    try {
      await api.put(`/pos/orders/${id}/status`, { status })
      showToast('success', `Đã chuyển sang "${STATUS[status]?.label || status}"`)
      load()
      if (selected?.id === id) refreshDetail(id)
    } catch (err) {
      showToast('error', err.response?.data?.message || err.message)
    } finally {
      setActionId(null)
    }
  }

  const openDetail = async (id) => {
    setSelected({ id, loading: true })
    try {
      const { data } = await api.get(`/pos/orders/${id}`)
      setSelected({ ...data, loading: false })
    } catch {
      setSelected({ id, loading: false, notFound: true })
    }
  }
  const refreshDetail = async (id) => {
    try {
      const { data } = await api.get(`/pos/orders/${id}`)
      setSelected((prev) => ({ ...(prev || {}), ...data, loading: false }))
    } catch { /* ignore */ }
  }
  const closeDetail = () => setSelected(null)

  return (
    <div className="h-full overflow-auto p-6">
      <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-brand-800">Quản lý đơn POS</h1>
          <p className="text-sm text-gray-600">Nhận và duyệt đơn bán tại quán.</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              className="input pl-8"
              placeholder="Tìm mã đơn / tên khách…"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && load()}
            />
          </div>
          <div className="relative">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="input pl-3 pr-8"
            >
              <option value="">Tất cả trạng thái</option>
              {Object.entries(STATUS).map(([k, v]) => (
                <option key={k} value={k}>{v.label}</option>
              ))}
            </select>
            <ChevronDown size={14} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
          </div>
          <button onClick={load} className="btn btn-outline" title="Tải lại"><RefreshCcw size={14} /> Tải lại</button>
        </div>
      </div>

      <div className="mb-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <StatCard label="Chờ nhận" value={counts.PENDING} icon={Hourglass} tone="text-amber-700 bg-amber-100" />
        <StatCard label="Đã nhận" value={counts.CONFIRMED} icon={CheckCircle2} tone="text-blue-700 bg-blue-100" />
        <StatCard label="Đang pha" value={counts.PREPARING} icon={ChefHat} tone="text-indigo-700 bg-indigo-100" />
        <StatCard label="Sẵn sàng" value={counts.READY} icon={PackageCheck} tone="text-brand-700 bg-brand-100" />
      </div>

      {toast && (
        <div className={`mb-3 rounded-xl border px-3 py-2 text-sm ${toast.type === 'success' ? 'border-emerald-200 bg-emerald-50 text-emerald-700' : 'border-red-200 bg-red-50 text-red-700'}`}>
          {toast.message}
        </div>
      )}

      {loading ? (
        <div className="card p-12 text-center text-gray-500">Đang tải…</div>
      ) : orders.length === 0 ? (
        <div className="card grid place-items-center gap-3 p-12 text-center text-gray-500">
          <Receipt size={36} className="text-brand-300" />
          <p>Chưa có đơn nào.</p>
        </div>
      ) : (
        <div className="card overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-brand-50 text-left text-xs uppercase tracking-wider text-brand-700">
              <tr>
                <th className="px-4 py-3">Mã đơn</th>
                <th className="px-4 py-3">Khách / Loại</th>
                <th className="px-4 py-3">Thời gian</th>
                <th className="px-4 py-3">Tổng tiền</th>
                <th className="px-4 py-3">Trạng thái</th>
                <th className="px-4 py-3 text-right">Hành động</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-100">
              {orders.map((o) => {
                const s = STATUS[o.status]
                const Icon = s?.icon || Receipt
                return (
                  <tr key={o.id} className="hover:bg-brand-50/50">
                    <td className="px-4 py-3">
                      <button onClick={() => openDetail(o.id)} className="font-medium text-brand-700 hover:underline">
                        #{o.orderCode || o.id}
                      </button>
                    </td>
                    <td className="px-4 py-3">
                      <p className="font-medium">{o.customerName || (o.customer?.fullName) || 'Khách vãng lai'}</p>
                      <p className="text-xs text-gray-500">{ORDER_TYPE[o.orderType]?.label || o.orderType}</p>
                    </td>
                    <td className="px-4 py-3 text-gray-600">
                      {o.createdAt ? new Date(o.createdAt).toLocaleString('vi-VN') : ''}
                    </td>
                    <td className="px-4 py-3 font-semibold">{fmt(o.finalAmount)}</td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-semibold ${s?.tone || 'bg-gray-100 text-gray-700'}`}>
                        <Icon size={11} /> {s?.label || o.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <ActionButtons
                        order={o}
                        busy={actionId === o.id}
                        onAccept={accept}
                        onUpdate={updateStatus}
                      />
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}

      {selected && <OrderDetailModal order={selected} onClose={closeDetail} onAccept={accept} onUpdate={updateStatus} busy={actionId === selected?.id} />}
    </div>
  )
}

function StatCard({ label, value, icon: Icon, tone }) {
  return (
    <div className="card flex items-center gap-3 p-3">
      <span className={`grid h-10 w-10 place-items-center rounded-xl ${tone}`}>
        <Icon size={18} />
      </span>
      <div>
        <p className="text-xs text-gray-500">{label}</p>
        <p className="text-xl font-bold text-brand-800">{value}</p>
      </div>
    </div>
  )
}

function ActionButtons({ order, busy, onAccept, onUpdate }) {
  const s = order.status
  if (s === 'COMPLETED' || s === 'CANCELLED') {
    return <span className="text-xs text-gray-400">—</span>
  }
  if (s === 'PENDING') {
    return (
      <div className="inline-flex gap-1.5">
        <button disabled={busy} onClick={() => onAccept(order.id)} className="btn btn-primary !py-1 !px-2.5 text-xs">
          <CheckCircle2 size={13} /> Nhận đơn
        </button>
        <button disabled={busy} onClick={() => onUpdate(order.id, 'CANCELLED')} className="btn btn-outline !py-1 !px-2.5 text-xs text-red-600">
          <XCircle size={13} /> Hủy
        </button>
      </div>
    )
  }
  if (s === 'CONFIRMED') {
    return (
      <div className="inline-flex gap-1.5">
        <button disabled={busy} onClick={() => onUpdate(order.id, 'PREPARING')} className="btn btn-primary !py-1 !px-2.5 text-xs">
          <ChefHat size={13} /> Pha chế
        </button>
        <button disabled={busy} onClick={() => onUpdate(order.id, 'READY')} className="btn btn-outline !py-1 !px-2.5 text-xs">
          <PackageCheck size={13} /> Sẵn sàng
        </button>
        <button disabled={busy} onClick={() => onUpdate(order.id, 'CANCELLED')} className="btn btn-outline !py-1 !px-2.5 text-xs text-red-600">
          <XCircle size={13} />
        </button>
      </div>
    )
  }
  if (s === 'PREPARING') {
    return (
      <button disabled={busy} onClick={() => onUpdate(order.id, 'READY')} className="btn btn-primary !py-1 !px-2.5 text-xs">
        <PackageCheck size={13} /> Sẵn sàng
      </button>
    )
  }
  if (s === 'READY') {
    return (
      <button disabled={busy} onClick={() => onUpdate(order.id, 'COMPLETED')} className="btn btn-primary !py-1 !px-2.5 text-xs">
        <CheckCircle2 size={13} /> Hoàn tất
      </button>
    )
  }
  return null
}

function OrderDetailModal({ order, onClose, onAccept, onUpdate, busy }) {
  if (!order) return null
  if (order.loading) {
    return (
      <div className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4">
        <div className="card p-8 text-gray-500">Đang tải chi tiết…</div>
      </div>
    )
  }
  if (order.notFound) {
    return (
      <div className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4">
        <div className="card max-w-sm space-y-3 p-6 text-center">
          <XCircle size={28} className="mx-auto text-red-500" />
          <p className="font-semibold">Không tìm thấy đơn hàng</p>
          <button onClick={onClose} className="btn btn-outline w-full">Đóng</button>
        </div>
      </div>
    )
  }

  const s = STATUS[order.status]
  const Icon = s?.icon || Receipt
  const items = order.items || []
  const customerName = order.customer?.fullName || order.customer?.username || order.customerName || 'Khách vãng lai'

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4">
      <div className="card w-full max-w-2xl max-h-[90vh] overflow-y-auto p-5">
        <div className="mb-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-semibold ${s?.tone}`}>
              <Icon size={12} /> {s?.label || order.status}
            </span>
            <p className="text-lg font-bold text-brand-800">#{order.orderCode || order.id}</p>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-700"><X size={20} /></button>
        </div>

        <div className="mb-4 grid gap-3 sm:grid-cols-2">
          <Info icon={User} label="Khách hàng" value={customerName} />
          <Info icon={Receipt} label="Loại đơn" value={ORDER_TYPE[order.orderType]?.label || order.orderType} />
          {order.receiverPhone && <Info icon={Phone} label="Số điện thoại" value={order.receiverPhone} />}
          {order.deliveryAddress && <Info icon={MapPin} label="Địa chỉ giao" value={order.deliveryAddress} />}
          <Info icon={Hourglass} label="Thời gian tạo" value={order.createdAt ? new Date(order.createdAt).toLocaleString('vi-VN') : '—'} />
          <Info icon={FileText} label="Thanh toán" value={order.paymentStatus || '—'} />
        </div>

        <div className="card border border-brand-100 p-3">
          <p className="mb-2 text-sm font-semibold text-brand-800">Chi tiết món ({items.length})</p>
          {items.length === 0 ? (
            <p className="py-4 text-center text-sm text-gray-500">Đơn không có món.</p>
          ) : (
            <ul className="divide-y divide-brand-100">
              {items.map((it, idx) => (
                <li key={it.productId || idx} className="flex items-center gap-3 py-2">
                  <div className="h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-brand-100">
                    <ProductImage url={it.imageUrl} name={it.productName} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="line-clamp-1 text-sm font-semibold">{it.productName}</p>
                    <p className="text-xs text-gray-500">
                      {it.sizeName || 'Mặc định'}{it.note ? ` · ${it.note}` : ''}
                    </p>
                    <p className="text-xs text-gray-500">{fmt(it.unitPrice)} × {it.quantity}</p>
                  </div>
                  <span className="text-sm font-bold text-brand-700">{fmt(it.totalPrice)}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {order.note && (
          <div className="mt-3 rounded-xl bg-amber-50 px-3 py-2 text-sm text-amber-700">
            <b>Ghi chú:</b> {order.note}
          </div>
        )}

        <div className="mt-4 space-y-2 border-t border-dashed border-brand-200 pt-3 text-sm">
          <Row k="Tạm tính" v={fmt(Number(order.finalAmount || 0) + Number(order.discountAmount || 0))} />
          {Number(order.discountAmount || 0) > 0 && (
            <Row k="Giảm giá" v={`- ${fmt(order.discountAmount)}`} tone="text-emerald-700" />
          )}
          <div className="flex items-center justify-between text-lg font-bold text-brand-800">
            <span>Tổng thanh toán</span>
            <span>{fmt(order.finalAmount)}</span>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-end gap-2 border-t border-brand-100 pt-3">
          {order.status === 'PENDING' && (
            <>
              <button disabled={busy} onClick={() => onUpdate(order.id, 'CANCELLED')} className="btn btn-outline text-red-600">
                <XCircle size={14} /> Từ chối
              </button>
              <button disabled={busy} onClick={() => onAccept(order.id)} className="btn btn-primary">
                <CheckCircle2 size={14} /> Nhận đơn
              </button>
            </>
          )}
          {order.status === 'CONFIRMED' && (
            <>
              <button disabled={busy} onClick={() => onUpdate(order.id, 'CANCELLED')} className="btn btn-outline text-red-600">
                <XCircle size={14} /> Hủy
              </button>
              <button disabled={busy} onClick={() => onUpdate(order.id, 'READY')} className="btn btn-outline">
                <PackageCheck size={14} /> Sẵn sàng
              </button>
              <button disabled={busy} onClick={() => onUpdate(order.id, 'PREPARING')} className="btn btn-primary">
                <ChefHat size={14} /> Bắt đầu pha chế
              </button>
            </>
          )}
          {order.status === 'PREPARING' && (
            <button disabled={busy} onClick={() => onUpdate(order.id, 'READY')} className="btn btn-primary">
              <PackageCheck size={14} /> Sẵn sàng giao
            </button>
          )}
          {order.status === 'READY' && (
            <button disabled={busy} onClick={() => onUpdate(order.id, 'COMPLETED')} className="btn btn-primary">
              <CheckCircle2 size={14} /> Hoàn tất đơn
            </button>
          )}
          {(order.status === 'COMPLETED' || order.status === 'CANCELLED') && (
            <button onClick={onClose} className="btn btn-outline">Đóng</button>
          )}
        </div>
      </div>
    </div>
  )
}

function Info({ icon: Icon, label, value }) {
  return (
    <div className="flex items-start gap-2 rounded-xl bg-brand-50/40 p-2.5">
      <span className="mt-0.5 text-brand-700"><Icon size={14} /></span>
      <div className="min-w-0 flex-1">
        <p className="text-xs text-gray-500">{label}</p>
        <p className="truncate text-sm font-medium">{value}</p>
      </div>
    </div>
  )
}

function Row({ k, v, tone }) {
  return (
    <div className={`flex items-center justify-between ${tone || 'text-gray-700'}`}>
      <span>{k}</span>
      <span className="font-medium">{v}</span>
    </div>
  )
}