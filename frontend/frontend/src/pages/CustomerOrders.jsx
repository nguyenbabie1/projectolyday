import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Receipt, Clock, ChevronRight, Package, X } from 'lucide-react'
import { api } from '../services/api'

const fmt = (n) => Number(n || 0).toLocaleString('vi-VN') + ' đ'

const ORDER_TYPE = {
  DINE_IN:   'Tại quán',
  TAKEAWAY:  'Mang đi',
  DELIVERY:  'Giao tận nơi',
}

const STATUS = {
  PENDING:   { label: 'Chờ xác nhận',  className: 'bg-amber-100 text-amber-800' },
  CONFIRMED: { label: 'Đã xác nhận',  className: 'bg-blue-100 text-blue-800' },
  PREPARING: { label: 'Đang pha chế', className: 'bg-blue-100 text-blue-800' },
  READY:     { label: 'Sẵn sàng',     className: 'bg-brand-100 text-brand-800' },
  COMPLETED: { label: 'Hoàn tất',     className: 'bg-green-100 text-green-800' },
  CANCELLED: { label: 'Đã hủy',       className: 'bg-red-100 text-red-800' },
}

const CANCELLABLE = ['PENDING', 'CONFIRMED']

export default function CustomerOrders() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [page, setPage] = useState(0)
  const [totalPages, setTotalPages] = useState(1)
  const [expanded, setExpanded] = useState(null)
  const [confirming, setConfirming] = useState(null)
  const [actionError, setActionError] = useState(null)
  const [cancelling, setCancelling] = useState(false)

  const load = (p = page) => {
    setLoading(true)
    api.get('/orders/me', { params: { page: p, size: 10 } })
      .then((r) => {
        const data = r.data?.content || r.data?.items || r.data || []
        setOrders(data)
        setTotalPages(r.data?.totalPages || 1)
      })
      .catch(() => setOrders([]))
      .finally(() => setLoading(false))
  }

  useEffect(() => { load(0) }, [])

  const toggleExpand = (orderId) => {
    setExpanded((prev) => (prev === orderId ? null : orderId))
  }

  const doCancel = async () => {
    if (!confirming) return
    setCancelling(true)
    setActionError(null)
    try {
      await api.put(`/orders/${confirming.id}/cancel`)
      setConfirming(null)
      load()
    } catch (err) {
      setActionError(err.response?.data?.message || 'Không thể hủy đơn hàng')
    } finally {
      setCancelling(false)
    }
  }

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold text-brand-800">Đơn hàng của tôi</h1>
        <p className="text-sm text-gray-600">Theo dõi trạng thái và lịch sử đơn hàng của bạn.</p>
      </div>

      {actionError && (
        <div className="card border-red-200 bg-red-50 p-3 text-sm text-red-700">{actionError}</div>
      )}

      {loading ? (
        <div className="card p-12 text-center text-gray-500">Đang tải…</div>
      ) : orders.length === 0 ? (
        <div className="card grid place-items-center gap-3 p-12 text-center text-gray-500">
          <Receipt size={36} className="text-brand-300" />
          <p>Bạn chưa có đơn hàng nào.</p>
          <Link to="/menu" className="btn btn-primary">Đặt món ngay</Link>
        </div>
      ) : (
        <div className="space-y-3">
          {orders.map((o) => (
            <div key={o.id} className="card p-4">
              {/* Header */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="font-semibold">#{o.orderCode || o.id}</p>
                  <p className="flex items-center gap-1 text-xs text-gray-500">
                    <Clock size={12} />
                    {o.createdAt ? new Date(o.createdAt).toLocaleString('vi-VN') : ''}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`badge ${STATUS[o.status]?.className || 'bg-gray-100 text-gray-800'}`}>
                    {STATUS[o.status]?.label || o.status}
                  </span>
                  <button
                    onClick={() => toggleExpand(o.id)}
                    className="btn btn-ghost !px-2"
                    title="Xem sản phẩm"
                  >
                    <Package size={14} />
                  </button>
                </div>
              </div>

              {/* Products (expanded) */}
              {expanded === o.id && o.items && o.items.length > 0 && (
                <div className="mt-3 space-y-2 rounded-xl bg-gray-50 p-3">
                  {o.items.map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between gap-3 text-sm">
                      <div className="flex-1">
                        <p className="font-medium">{item.productName || 'Sản phẩm'}</p>
                        <p className="text-xs text-gray-500">
                          {item.sizeName ? `Size: ${item.sizeName} · ` : ''}
                          x{item.quantity}
                        </p>
                        {item.note && <p className="text-xs italic text-gray-400">Ghi chú: {item.note}</p>}
                      </div>
                      <span className="font-medium text-brand-700">{fmt(item.totalPrice)}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* Footer */}
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-dashed border-brand-100 pt-3">
                <p className="text-sm text-gray-600">
                  {ORDER_TYPE[o.orderType] || o.orderType}
                  {o.orderType === 'DELIVERY' && o.deliveryAddress && (
                    <span className="ml-1">· {o.deliveryAddress}</span>
                  )}
                </p>
                <div className="flex items-center gap-3">
                  <p className="text-lg font-semibold text-brand-700">{fmt(o.finalAmount)}</p>
                  {CANCELLABLE.includes(o.status) && (
                    <button
                      onClick={() => { setActionError(null); setConfirming(o) }}
                      className="btn btn-outline !border-red-300 !text-red-600 hover:!bg-red-50"
                    >
                      <X size={14} /> Hủy đơn
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2">
              <button
                disabled={page === 0}
                onClick={() => { setPage((p) => p - 1); load(page - 1) }}
                className="btn btn-outline disabled:opacity-50"
              >
                ← Trước
              </button>
              <span className="text-sm text-gray-600">
                Trang {page + 1} / {totalPages}
              </span>
              <button
                disabled={page + 1 >= totalPages}
                onClick={() => { setPage((p) => p + 1); load(page + 1) }}
                className="btn btn-outline disabled:opacity-50"
              >
                Sau →
              </button>
            </div>
          )}
        </div>
      )}

      {/* Cancel confirmation modal */}
      {confirming && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4">
          <div className="card w-full max-w-md space-y-4 p-6">
            <div className="flex items-center gap-2">
              <X className="text-red-600" size={20} />
              <h3 className="text-lg font-semibold">Xác nhận hủy đơn</h3>
            </div>
            <p className="text-sm text-gray-600">
              Bạn có chắc chắn muốn hủy đơn hàng <b>#{confirming.orderCode || confirming.id}</b> không?
              Hành động này không thể hoàn tác.
            </p>
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setConfirming(null)}
                disabled={cancelling}
                className="btn btn-outline"
              >
                Không
              </button>
              <button
                onClick={doCancel}
                disabled={cancelling}
                className="btn btn-primary !bg-red-600 hover:!bg-red-700"
              >
                {cancelling ? 'Đang hủy…' : 'Hủy đơn'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
