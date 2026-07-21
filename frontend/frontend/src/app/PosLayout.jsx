import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  Coffee, Search, ShoppingCart, Plus, Minus, Trash2, Send, LogOut, User, Receipt, Tag, X, Shield, Utensils, Truck,
} from 'lucide-react'
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { logout } from '../features/auth/authSlice'
import { getRole, isStaff } from '../features/auth/roles'
import { fetchCategories, fetchProducts, fetchSizes, fetchToppings } from '../features/products/productsSlice'
import { api } from '../services/api'
import { ConfirmModal } from './adminCommon'

const fmt = (n) => Number(n || 0).toLocaleString('vi-VN') + ' đ'

const ORDER_TYPES = [
  { v: 'DINE_IN', l: 'Tại quán', icon: Utensils },
  { v: 'TAKEAWAY', l: 'Mang đi', icon: ShoppingCart },
  { v: 'DELIVERY', l: 'Giao tận', icon: Truck },
]
const PAYMENTS = [
  { v: 'CASH', l: 'Tiền mặt' },
  { v: 'CARD', l: 'Thẻ' },
  { v: 'WALLET', l: 'Ví điện tử' },
  { v: 'BANKING', l: 'Chuyển khoản' },
]

export default function PosLayout() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const location = useLocation()
  const { user, token } = useSelector((s) => s.auth)
  const [confirmLogout, setConfirmLogout] = useState(false)

  useEffect(() => {
    if (token) {
      dispatch(fetchProducts({ size: 100 }))
      dispatch(fetchCategories())
      dispatch(fetchSizes())
      dispatch(fetchToppings())
    }
  }, [dispatch, token])

  if (!token) {
    return (
      <div className="grid min-h-screen place-items-center bg-brand-50">
        <div className="card max-w-md space-y-3 p-8 text-center">
          <div className="mx-auto grid h-12 w-12 place-items-center rounded-xl bg-brand-600 text-white"><Coffee size={22} /></div>
          <p className="text-lg font-semibold">Vui lòng đăng nhập để sử dụng POS.</p>
          <Link to="/login" className="btn btn-primary w-full">Đăng nhập</Link>
        </div>
      </div>
    )
  }

  if (!isStaff(user)) {
    return (
      <div className="grid min-h-screen place-items-center bg-brand-50">
        <div className="card max-w-md space-y-3 p-8 text-center">
          <p className="text-lg font-semibold text-red-600">Tài khoản không có quyền POS.</p>
          <Link to="/" className="btn btn-outline w-full">Về trang chủ</Link>
        </div>
      </div>
    )
  }

  const role = getRole(user)
  const handleLogout = () => {
    dispatch(logout())
    setConfirmLogout(false)
    navigate('/login')
  }

  const navTitle = (pathname) => {
    if (pathname.startsWith('/pos/orders')) return 'Đơn POS'
    if (pathname.startsWith('/admin')) return 'Quản trị'
    return 'POS · Bán hàng'
  }

  const navItems = [
    { to: '/pos', end: true, icon: ShoppingCart, label: 'Bán hàng' },
    { to: '/pos/orders', end: false, icon: Receipt, label: 'Đơn POS' },
  ]
  if (role === 'ADMIN') {
    navItems.push({ to: '/admin', end: false, icon: Shield, label: 'Quản trị' })
  }

  return (
    <div className="flex min-h-screen bg-brand-50">
      <aside className="sticky top-0 hidden h-screen w-60 shrink-0 flex-col border-r border-brand-100 bg-white md:flex">
        <div className="flex h-14 items-center gap-2.5 border-b border-brand-100 px-5">
          <span className="grid h-9 w-9 place-items-center overflow-hidden rounded-xl bg-white shadow">
            <img src="/logo.png" alt="CSOMS" className="h-full w-full object-cover" />
          </span>
          <div>
            <p className="text-sm font-bold text-brand-800">CSOMS</p>
            <p className="text-[10px] font-semibold uppercase tracking-wider text-brand-400">POS · Bán hàng</p>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto p-3 text-sm">
          <div className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-wider text-gray-400">Menu</div>
          {navItems.map((it) => {
            const isActive = it.end
              ? location.pathname === it.to
              : location.pathname === it.to || location.pathname.startsWith(it.to + '/')
            return (
              <Link
                key={it.to}
                to={it.to}
                end={it.end}
                className={`flex items-center gap-2.5 rounded-xl px-3 py-2 transition ${
                  isActive ? 'bg-brand-100 text-brand-800 font-semibold' : 'text-gray-700 hover:bg-brand-50'
                }`}
              >
                <it.icon size={16} /> {it.label}
              </Link>
            )
          })}
        </nav>

        <div className="border-t border-brand-100 p-3">
          <div className="flex items-center gap-2.5 rounded-xl bg-brand-50 px-3 py-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-600 text-xs font-bold text-white">
              {(user?.fullName || user?.username || 'A').charAt(0).toUpperCase()}
            </div>
            <div className="flex-1 truncate">
              <p className="text-sm font-medium text-gray-900 truncate">{user?.fullName || user?.username}</p>
              <p className="text-[11px] text-gray-500">{role}</p>
            </div>
            <button
              onClick={() => setConfirmLogout(true)}
              className="grid h-8 w-8 place-items-center rounded-lg text-gray-500 hover:bg-white hover:text-red-600"
              title="Đăng xuất"
            >
              <LogOut size={15} />
            </button>
          </div>
        </div>
      </aside>

      <main className="flex h-screen min-h-0 flex-1 flex-col overflow-hidden">
        <div className="md:hidden flex items-center justify-between border-b border-brand-100 bg-white px-4 py-3">
          <div className="flex items-center gap-2">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand-600 text-white"><Coffee size={16} /></span>
            <span className="font-bold text-brand-800">POS</span>
          </div>
          <button onClick={() => setConfirmLogout(true)} className="btn btn-outline py-1.5 px-3"><LogOut size={14} /> Đăng xuất</button>
        </div>
        <div className="hidden h-14 items-center gap-2.5 border-b border-brand-100 bg-white px-5 md:flex">
          <span className="text-sm font-semibold text-brand-800">{navTitle(location.pathname)}</span>
        </div>
        <Outlet />
      </main>

      <ConfirmModal
        open={confirmLogout}
        onClose={() => setConfirmLogout(false)}
        onConfirm={handleLogout}
        title="Đăng xuất"
        message={`Bạn có chắc muốn đăng xuất khỏi tài khoản ${user?.username}?`}
      />
    </div>
  )
}

// ====== POS Sale Page ======
export function PosSalePage() {
  const dispatch = useDispatch()
  const { items, categories, sizes, toppings } = useSelector((s) => s.products)
  const [keyword, setKeyword] = useState('')
  const [categoryId, setCategoryId] = useState('')
  const [cart, setCart] = useState([])
  const [activeProduct, setActiveProduct] = useState(null)
  const [sizeId, setSizeId] = useState(null)
  const [toppingIds, setToppingIds] = useState([])
  const [qty, setQty] = useState(1)
  const [orderType, setOrderType] = useState('TAKEAWAY')
  const [paymentMethod, setPaymentMethod] = useState('CASH')
  const [promotionCode, setPromotionCode] = useState('')
  const [customerName, setCustomerName] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [message, setMessage] = useState(null)

  useEffect(() => {
    dispatch(fetchProducts({ size: 100 }))
    dispatch(fetchCategories())
    dispatch(fetchSizes())
    dispatch(fetchToppings())
  }, [dispatch])

  const filtered = items.filter((p) => {
    if (categoryId && p.category?.id !== categoryId) return false
    if (keyword && !p.name.toLowerCase().includes(keyword.toLowerCase())) return false
    if (p.status && p.status !== 'ACTIVE') return false
    return true
  })

  const openCustomize = (p) => {
    setActiveProduct(p); setSizeId(null); setToppingIds([]); setQty(1)
  }
  const closeCustomize = () => setActiveProduct(null)

  const addToCart = () => {
    if (!activeProduct) return
    const sizeObj = sizes.find((s) => s.id === sizeId)
    const sizeFee = Number(sizeObj?.extraPrice || 0)
    const toppingList = toppings.filter((t) => toppingIds.includes(t.id))
    const toppingFee = toppingList.reduce((s, t) => s + Number(t.extraPrice || t.price || 0), 0)
    const unit = Number(activeProduct.basePrice) + sizeFee + toppingFee
    setCart((prev) => [
      ...prev,
      {
        lineId: `${activeProduct.id}-${sizeId || 'def'}-${toppingIds.sort().join('_')}-${Date.now()}`,
        productId: activeProduct.id,
        productName: activeProduct.name,
        sizeId: sizeId || null,
        sizeName: sizeObj?.name || 'Mặc định',
        toppingNames: toppingList.map((t) => t.name),
        unitPrice: Number(activeProduct.basePrice) + sizeFee,
        toppingIds,
        toppingPrice: toppingFee,
        quantity: qty,
        unit,
      },
    ])
    closeCustomize()
  }

  const inc = (lineId) => setCart((c) => c.map((it) => it.lineId === lineId ? { ...it, quantity: it.quantity + 1 } : it))
  const dec = (lineId) => setCart((c) => c.flatMap((it) => {
    if (it.lineId !== lineId) return [it]
    if (it.quantity <= 1) return []
    return [{ ...it, quantity: it.quantity - 1 }]
  }))
  const remove = (lineId) => setCart((c) => c.filter((it) => it.lineId !== lineId))

  const subtotal = cart.reduce((s, it) => s + (it.unitPrice + it.toppingPrice) * it.quantity, 0)
  const itemCount = cart.reduce((s, it) => s + it.quantity, 0)

  const checkout = async () => {
    if (cart.length === 0) return
    if (!confirm(`Tạo đơn với ${itemCount} món, tổng ${fmt(subtotal)}?`)) return
    setSubmitting(true); setMessage(null)
    try {
      const payload = {
        orderType,
        customerName: customerName || null,
        items: cart.map((it) => ({
          productId: it.productId,
          sizeId: it.sizeId,
          quantity: it.quantity,
          toppingIds: it.toppingIds,
        })),
        promotionCode: promotionCode || undefined,
      }
      const { data: order } = await api.post('/pos/orders', payload)
      await api.post('/payments', {
        orderId: order.id, paymentMethod, amount: order.finalAmount ?? subtotal,
      }).catch(() => null)
      setMessage({ type: 'success', text: `Tạo đơn #${order.orderCode || order.id} thành công` })
      setCart([]); setPromotionCode(''); setCustomerName('')
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.message || err.message })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="grid h-full min-h-0 flex-1 grid-cols-1 lg:grid-cols-[1fr_400px]">
      <section className="flex min-h-0 flex-col overflow-hidden">
        <div className="border-b border-brand-100 bg-white p-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-100 text-brand-700">
              <ShoppingCart size={16} />
            </span>
            <div>
              <p className="text-sm font-semibold text-brand-800">Chọn món</p>
              <p className="text-xs text-gray-500">{filtered.length} món đang hiển thị</p>
            </div>
          </div>
          <div className="relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              className="input pl-8"
              placeholder="Tìm món theo tên…"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
            />
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            <button
              onClick={() => setCategoryId('')}
              className={`rounded-xl border px-3 py-1.5 text-xs font-medium transition ${
                !categoryId ? 'border-brand-600 bg-brand-600 text-white shadow' : 'border-brand-200 bg-white text-gray-700 hover:bg-brand-50'
              }`}
            >
              Tất cả
            </button>
            {categories.map((c) => (
              <button
                key={c.id}
                onClick={() => setCategoryId(c.id)}
                className={`rounded-xl border px-3 py-1.5 text-xs font-medium transition ${
                  categoryId === c.id ? 'border-brand-600 bg-brand-600 text-white shadow' : 'border-brand-200 bg-white text-gray-700 hover:bg-brand-50'
                }`}
              >
                {c.name}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 overflow-auto bg-brand-50 p-4">
          {filtered.length === 0 ? (
            <div className="grid h-full place-items-center text-gray-500">Không có sản phẩm.</div>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
              {filtered.map((p) => (
                <button
                  key={p.id}
                  onClick={() => openCustomize(p)}
                  className="card flex flex-col items-stretch overflow-hidden text-left transition hover:-translate-y-0.5 hover:shadow-md active:scale-[0.98]"
                >
                  <div className="grid aspect-[4/3] place-items-center bg-gradient-to-br from-brand-100 to-brand-50">
                    {p.imageUrl ? (
                      <img src={p.imageUrl} className="h-full w-full object-cover" alt={p.name} />
                    ) : (
                      <Coffee size={42} className="text-brand-300" />
                    )}
                  </div>
                  <div className="p-3">
                    <p className="line-clamp-1 font-semibold text-gray-900">{p.name}</p>
                    <div className="mt-1 flex items-center justify-between">
                      <p className="text-sm font-bold text-brand-700">{fmt(p.basePrice)}</p>
                      <span className="rounded-lg bg-brand-600 p-1 text-white">
                        <Plus size={12} />
                      </span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      <aside className="flex min-h-0 flex-col border-l border-brand-100 bg-white">
        <div className="border-b border-brand-100 p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShoppingCart size={18} className="text-brand-700" />
              <p className="font-semibold text-brand-800">Đơn hiện tại</p>
            </div>
            {itemCount > 0 && (
              <span className="rounded-full bg-brand-600 px-2 py-0.5 text-xs font-bold text-white">{itemCount} món</span>
            )}
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2 text-sm">
            {ORDER_TYPES.map((o) => (
              <button
                key={o.v}
                onClick={() => setOrderType(o.v)}
                className={`flex flex-col items-center gap-1 rounded-xl border px-2 py-2 transition ${
                  orderType === o.v ? 'border-brand-600 bg-brand-100 text-brand-800' : 'border-brand-200 bg-white text-gray-600 hover:bg-brand-50'
                }`}
              >
                <o.icon size={14} />
                <span className="text-xs">{o.l}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 overflow-auto p-3">
          {cart.length === 0 ? (
            <div className="grid h-full place-items-center text-center text-sm text-gray-500">
              <div>
                <ShoppingCart size={32} className="mx-auto text-brand-300" />
                <p className="mt-2 font-medium">Chưa có món nào</p>
                <p className="text-xs text-gray-400">Bấm vào món bên trái để thêm</p>
              </div>
            </div>
          ) : (
            <div className="space-y-2">
              {cart.map((it) => (
                <div key={it.lineId} className="rounded-xl border border-brand-100 bg-brand-50 p-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="line-clamp-1 text-sm font-semibold">{it.productName}</p>
                      <p className="text-[11px] text-gray-500">
                        {it.sizeName}
                        {it.toppingNames?.length ? ` · ${it.toppingNames.join(', ')}` : ''}
                      </p>
                      <p className="text-xs text-brand-700 font-medium">{fmt(it.unitPrice + it.toppingPrice)}</p>
                    </div>
                    <button onClick={() => remove(it.lineId)} className="rounded-md p-1 text-red-500 hover:bg-red-50">
                      <X size={14} />
                    </button>
                  </div>
                  <div className="mt-1.5 flex items-center justify-between">
                    <div className="inline-flex items-center rounded-lg border border-brand-200 bg-white">
                      <button onClick={() => dec(it.lineId)} className="px-2 py-1 hover:bg-brand-50"><Minus size={12} /></button>
                      <span className="min-w-[28px] text-center text-sm font-semibold">{it.quantity}</span>
                      <button onClick={() => inc(it.lineId)} className="px-2 py-1 hover:bg-brand-50"><Plus size={12} /></button>
                    </div>
                    <span className="text-sm font-bold text-brand-700">{fmt((it.unitPrice + it.toppingPrice) * it.quantity)}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="space-y-3 border-t border-brand-100 p-4 bg-gray-50/50">
          <input
            className="input"
            placeholder="Tên khách (không bắt buộc)"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
          />
          <div className="grid grid-cols-4 gap-1.5">
            {PAYMENTS.map((p) => (
              <button
                key={p.v}
                onClick={() => setPaymentMethod(p.v)}
                className={`rounded-lg border px-1 py-1.5 text-[11px] font-medium transition ${
                  paymentMethod === p.v ? 'border-brand-600 bg-brand-100 text-brand-800' : 'border-brand-200 bg-white text-gray-600 hover:bg-brand-50'
                }`}
              >
                {p.l}
              </button>
            ))}
          </div>

          <div className="relative">
            <Tag size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              className="input pl-8 uppercase"
              placeholder="Mã khuyến mãi (tùy chọn)"
              value={promotionCode}
              onChange={(e) => setPromotionCode(e.target.value.trim().toUpperCase())}
            />
          </div>

          <div className="flex items-center justify-between border-t border-dashed border-brand-200 pt-2">
            <span className="text-sm text-gray-600">Tạm tính</span>
            <span className="text-sm font-medium text-gray-700">{fmt(subtotal)}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-gray-900">Tổng cộng</span>
            <span className="text-xl font-bold text-brand-700">{fmt(subtotal)}</span>
          </div>

          {message && (
            <div className={`rounded-xl px-3 py-2 text-sm ${message.type === 'success' ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'}`}>
              {message.text}
            </div>
          )}

          <button
            disabled={submitting || cart.length === 0}
            onClick={checkout}
            className="btn btn-primary w-full"
          >
            <Send size={14} /> {submitting ? 'Đang tạo…' : 'Thanh toán & tạo đơn'}
          </button>
          <button onClick={() => setCart([])} disabled={cart.length === 0} className="btn btn-outline w-full">
            <Trash2 size={14} /> Hủy đơn
          </button>
        </div>
      </aside>

      {activeProduct && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4">
          <div className="card w-full max-w-md space-y-4 p-5">
            <div className="flex items-start gap-3">
              <div className="grid h-16 w-16 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-brand-100 to-brand-50">
                {activeProduct.imageUrl ? (
                  <img src={activeProduct.imageUrl} className="h-full w-full rounded-xl object-cover" alt="" />
                ) : (
                  <Coffee size={32} className="text-brand-300" />
                )}
              </div>
              <div className="flex-1">
                <p className="text-lg font-semibold text-gray-900">{activeProduct.name}</p>
                <p className="text-sm text-brand-700 font-bold">{fmt(activeProduct.basePrice)}</p>
              </div>
              <button onClick={closeCustomize} className="text-gray-400 hover:text-gray-700"><X size={20} /></button>
            </div>

            <div>
              <p className="label mb-2">Size</p>
              <div className="flex flex-wrap gap-2">
                {sizes.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => setSizeId(s.id)}
                    className={`rounded-xl border px-3 py-1.5 text-sm transition ${
                      sizeId === s.id ? 'border-brand-600 bg-brand-600 text-white shadow' : 'border-brand-200 bg-white text-gray-700 hover:bg-brand-50'
                    }`}
                  >
                    {s.name}{s.extraPrice && Number(s.extraPrice) > 0 ? ` +${fmt(s.extraPrice)}` : ''}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="label mb-2">Topping</p>
              <div className="flex flex-wrap gap-2">
                {toppings.map((t) => {
                  const active = toppingIds.includes(t.id)
                  const price = t.extraPrice ?? t.price
                  return (
                    <button
                      key={t.id}
                      onClick={() => setToppingIds((p) => p.includes(t.id) ? p.filter((x) => x !== t.id) : [...p, t.id])}
                      className={`rounded-xl border px-3 py-1.5 text-sm transition ${
                        active ? 'border-brand-600 bg-brand-100 text-brand-800' : 'border-brand-200 bg-white text-gray-700 hover:bg-brand-50'
                      }`}
                    >
                      {t.name}{price && Number(price) > 0 ? ` +${fmt(price)}` : ''}
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="flex items-center justify-between rounded-xl bg-brand-50 px-3 py-2">
              <p className="label text-brand-700">Số lượng</p>
              <div className="inline-flex items-center rounded-lg border border-brand-200 bg-white">
                <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="px-2.5 py-1.5 hover:bg-brand-50"><Minus size={12} /></button>
                <span className="min-w-[32px] text-center text-sm font-bold">{qty}</span>
                <button onClick={() => setQty((q) => q + 1)} className="px-2.5 py-1.5 hover:bg-brand-50"><Plus size={12} /></button>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-1">
              <button onClick={closeCustomize} className="btn btn-outline">Hủy</button>
              <button onClick={addToCart} className="btn btn-primary"><Plus size={14} /> Thêm vào đơn</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
