import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import { Tag, CreditCard, MapPin, Truck, ShoppingBag, Check, ImageIcon } from 'lucide-react'
import { api } from '../services/api'
import { clearCart } from '../features/cart/cartSlice'

const fmt = (n) => Number(n || 0).toLocaleString('vi-VN') + ' đ'

function CheckoutImage({ url, name }) {
  if (url && (url.startsWith('http://') || url.startsWith('https://') || url.startsWith('/uploads/') || url.startsWith('data:'))) {
    return <img src={url} alt={name} className="h-full w-full rounded-lg object-cover" />
  }
  return (
    <div className="grid h-full w-full place-items-center rounded-lg bg-gradient-to-br from-brand-100 to-brand-50 text-brand-400">
      <ImageIcon size={16} />
    </div>
  )
}

const ORDER_TYPES = [
  { value: 'DINE_IN', label: 'Tại quán', icon: ShoppingBag },
  { value: 'TAKEAWAY', label: 'Mang đi', icon: Truck },
  { value: 'DELIVERY', label: 'Giao tận nơi', icon: MapPin },
]

const PAYMENTS = [
  { value: 'CASH', label: 'Tiền mặt' },
  { value: 'CARD', label: 'Thẻ' },
  { value: 'WALLET', label: 'Ví điện tử' },
  { value: 'BANKING', label: 'Chuyển khoản' },
]

export default function Checkout() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const items = useSelector((s) => s.cart.items)
  const { token } = useSelector((s) => s.auth)

  const [orderType, setOrderType] = useState('TAKEAWAY')
  const [promotionCode, setPromotionCode] = useState('')
  const [deliveryAddress, setDeliveryAddress] = useState('')
  const [receiverPhone, setReceiverPhone] = useState('')
  const [note, setNote] = useState('')
  const [paymentMethod, setPaymentMethod] = useState('CASH')

  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState(null)
  const [success, setSuccess] = useState(null)
  const [validating, setValidating] = useState(false)
  const [promotionInfo, setPromotionInfo] = useState(null)

  const subtotal = items.reduce((s, it) => s + (it.unitPrice + it.toppingPrice) * it.quantity, 0)
  const discount = Number(promotionInfo?.discountAmount || 0)
  const total = Math.max(0, subtotal - discount)

  useEffect(() => {
    if (!promotionCode) { setPromotionInfo(null); return }
    setValidating(true)
    api.get('/promotions/validate', { params: { code: promotionCode, total: subtotal } })
      .then((r) => setPromotionInfo({ ...r.data, code: promotionCode, discountAmount: r.data?.discountAmount ?? 0 }))
      .catch((err) => {
        setPromotionInfo(null)
        setError(err.response?.data?.message || 'Mã khuyến mãi không hợp lệ')
      })
      .finally(() => setValidating(false))
  }, [promotionCode, subtotal])

  if (!token) {
    return (
      <div className="card mx-auto max-w-md p-6 text-center">
        <p className="font-semibold">Vui lòng đăng nhập để thanh toán.</p>
        <Link to="/login" className="btn btn-primary mt-3 w-full">Đăng nhập</Link>
      </div>
    )
  }

  const submit = async (e) => {
    e.preventDefault()
    if (items.length === 0) { setError('Giỏ hàng đang trống.'); return }
    setError(null); setSuccess(null); setSubmitting(true)
    const payload = {
      orderType,
      items: items.map((it) => ({
        productId: it.productId,
        sizeId: it.sizeId,
        quantity: it.quantity,
        toppingIds: it.toppingIds,
        note: it.note,
      })),
      promotionCode: promotionCode || undefined,
      deliveryAddress: orderType === 'DELIVERY' ? deliveryAddress : undefined,
      receiverPhone: orderType === 'DELIVERY' ? receiverPhone : undefined,
      note,
    }
    try {
      const { data: order } = await api.post('/orders', payload)
      if (orderType !== 'DINE_IN') {
        // Tạo payment record (CASH mặc định) - bỏ qua nếu backend yêu cầu thêm
        try {
          await api.post('/payments', {
            orderId: order.id,
            paymentMethod,
            amount: order.finalAmount ?? total,
          })
        } catch { /* cho phép bỏ qua nếu backend khác */ }
      }
      dispatch(clearCart())
      setSuccess('Đặt hàng thành công!')
      setTimeout(() => navigate(`/orders`), 1200)
    } catch (err) {
      setError(err.response?.data?.message || err.message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="grid gap-6 md:grid-cols-[1fr_360px]">
      <form onSubmit={submit} className="space-y-5">
        <h1 className="text-2xl font-bold text-brand-800">Thanh toán</h1>

        <section className="card space-y-3 p-5">
          <h2 className="font-semibold">Hình thức đơn</h2>
          <div className="grid gap-2 sm:grid-cols-3">
            {ORDER_TYPES.map((t) => (
              <button
                type="button"
                key={t.value}
                onClick={() => setOrderType(t.value)}
                className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-sm transition ${
                  orderType === t.value
                    ? 'border-brand-600 bg-brand-100 text-brand-800'
                    : 'border-brand-200 text-gray-700 hover:bg-brand-50'
                }`}
              >
                <t.icon size={16} /> {t.label}
              </button>
            ))}
          </div>

          {orderType === 'DELIVERY' && (
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="space-y-1">
                <span className="label">Địa chỉ giao</span>
                <input className="input" value={deliveryAddress} onChange={(e) => setDeliveryAddress(e.target.value)} />
              </label>
              <label className="space-y-1">
                <span className="label">Số điện thoại</span>
                <input className="input" value={receiverPhone} onChange={(e) => setReceiverPhone(e.target.value)} />
              </label>
            </div>
          )}
        </section>

        <section className="card space-y-3 p-5">
          <h2 className="font-semibold">Phương thức thanh toán</h2>
          <div className="grid gap-2 sm:grid-cols-4">
            {PAYMENTS.map((p) => (
              <button
                type="button"
                key={p.value}
                onClick={() => setPaymentMethod(p.value)}
                className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-sm transition ${
                  paymentMethod === p.value
                    ? 'border-brand-600 bg-brand-100 text-brand-800'
                    : 'border-brand-200 text-gray-700 hover:bg-brand-50'
                }`}
              >
                <CreditCard size={14} /> {p.label}
              </button>
            ))}
          </div>
        </section>

        <section className="card space-y-3 p-5">
          <h2 className="font-semibold">Khuyến mãi & ghi chú</h2>
          <label className="space-y-1">
            <span className="label">Mã khuyến mãi</span>
            <div className="relative">
              <Tag size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                className="input pl-8"
                value={promotionCode}
                onChange={(e) => setPromotionCode(e.target.value.trim().toUpperCase())}
                placeholder="Nhập mã…"
              />
            </div>
          </label>
          {validating && <p className="text-xs text-gray-500">Đang kiểm tra mã…</p>}
          {promotionInfo && (
            <div className="rounded-xl bg-emerald-50 px-3 py-2 text-sm text-emerald-700">
              Áp dụng mã <b>{promotionInfo.code}</b> – Giảm {fmt(promotionInfo.discountAmount)}.
            </div>
          )}
          <label className="space-y-1">
            <span className="label">Ghi chú cho quán</span>
            <textarea className="input min-h-[80px]" value={note} onChange={(e) => setNote(e.target.value)} placeholder="Ít đường, nhiều đá…" />
          </label>
        </section>

        {error && <div className="card border-red-200 bg-red-50 p-3 text-sm text-red-700">{error}</div>}
        {success && (
          <div className="card border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-700">
            <Check size={14} className="-mt-1 mr-1 inline" /> {success}
          </div>
        )}

        <button disabled={submitting || items.length === 0} className="btn btn-primary w-full">
          {submitting ? 'Đang đặt hàng…' : `Đặt hàng ${fmt(total)}`}
        </button>
      </form>

      <aside className="card sticky top-20 h-fit space-y-3 p-5">
        <h2 className="font-semibold">Tóm tắt đơn</h2>
        <div className="space-y-2 max-h-72 overflow-auto pr-1">
          {items.map((it) => (
            <div key={it.lineId} className="flex items-start gap-3 text-sm">
              <div className="h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-brand-100">
                <CheckoutImage url={it.imageUrl} name={it.productName} />
              </div>
              <div className="min-w-0 flex-1">
                <p className="line-clamp-1 font-medium">{it.productName}</p>
                <p className="text-xs text-gray-500">x{it.quantity} · {it.sizeName}</p>
              </div>
              <span className="font-medium">{fmt((it.unitPrice + it.toppingPrice) * it.quantity)}</span>
            </div>
          ))}
        </div>
        <div className="border-t border-dashed border-brand-100 pt-3 text-sm">
          <Row k="Tạm tính" v={fmt(subtotal)} />
          {discount > 0 && <Row k="Giảm giá" v={`- ${fmt(discount)}`} color="emerald" />}
          <div className="mt-2 flex items-center justify-between text-lg font-bold text-brand-700">
            <span>Tổng cần trả</span>
            <span>{fmt(total)}</span>
          </div>
        </div>
      </aside>
    </div>
  )
}

function Row({ k, v, color }) {
  const cls = color === 'emerald' ? 'text-emerald-700' : 'text-gray-700'
  return (
    <div className={`flex items-center justify-between ${cls}`}>
      <span>{k}</span>
      <span>{v}</span>
    </div>
  )
}
