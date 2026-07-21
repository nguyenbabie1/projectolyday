import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { ShoppingBag, Trash2, Minus, Plus, ArrowRight, ImageIcon } from 'lucide-react'
import { removeItem, updateQuantity, clearCart } from '../features/cart/cartSlice'

const fmt = (n) => Number(n || 0).toLocaleString('vi-VN') + ' đ'

function ItemImage({ url, name }) {
  if (url && (url.startsWith('http://') || url.startsWith('https://') || url.startsWith('/uploads/') || url.startsWith('data:'))) {
    return <img src={url} alt={name} className="h-full w-full rounded-xl object-cover" />
  }
  return (
    <div className="grid h-full w-full place-items-center rounded-xl bg-gradient-to-br from-brand-100 to-brand-50 text-brand-400">
      <ImageIcon size={26} />
    </div>
  )
}

export default function Cart() {
  const dispatch = useDispatch()
  const items = useSelector((s) => s.cart.items)

  const total = items.reduce((sum, it) => sum + (it.unitPrice + it.toppingPrice) * it.quantity, 0)

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-brand-800">Giỏ hàng</h1>
        {items.length > 0 && (
          <button onClick={() => dispatch(clearCart())} className="btn btn-ghost text-red-600">
            <Trash2 size={14} /> Xóa tất cả
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="card grid place-items-center gap-3 p-12 text-center text-gray-500">
          <ShoppingBag size={40} className="text-brand-300" />
          <p>Giỏ hàng đang trống.</p>
          <Link to="/menu" className="btn btn-primary">Khám phá menu</Link>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-[1fr_320px]">
          <div className="space-y-3">
            {items.map((item) => (
              <div key={item.lineId} className="card flex items-center gap-4 p-4">
                <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-brand-100">
                  <ItemImage url={item.imageUrl} name={item.productName} />
                </div>
                <div className="flex-1">
                  <p className="font-semibold">{item.productName}</p>
                  <p className="text-xs text-gray-500">
                    Size: {item.sizeName}
                    {item.toppingIds?.length ? ` · ${item.toppingIds.length} topping` : ''}
                  </p>
                  <p className="mt-1 text-sm font-medium text-brand-700">
                    {fmt(item.unitPrice + item.toppingPrice)}
                  </p>
                </div>
                <div className="inline-flex items-center rounded-xl border border-brand-200">
                  <button
                    onClick={() => item.quantity > 1
                      ? dispatch(updateQuantity({ lineId: item.lineId, quantity: item.quantity - 1 }))
                      : dispatch(removeItem(item.lineId))}
                    className="btn btn-ghost !px-3"
                  >
                    {item.quantity > 1 ? <Minus size={14} /> : <Trash2 size={14} className="text-red-500" />}
                  </button>
                  <span className="min-w-[40px] text-center font-semibold">{item.quantity}</span>
                  <button
                    onClick={() => dispatch(updateQuantity({ lineId: item.lineId, quantity: item.quantity + 1 }))}
                    className="btn btn-ghost !px-3"
                  >
                    <Plus size={14} />
                  </button>
                </div>
                <div className="hidden text-right font-semibold sm:block">
                  {fmt((item.unitPrice + item.toppingPrice) * item.quantity)}
                </div>
              </div>
            ))}
          </div>

          <aside className="card sticky top-20 h-fit space-y-3 p-5">
            <p className="text-sm text-gray-600">Tạm tính</p>
            <p className="text-3xl font-bold text-brand-700">{fmt(total)}</p>
            <div className="border-t border-dashed border-brand-100 pt-3 text-sm text-gray-600">
              <p>Phí giao hàng sẽ được tính ở bước thanh toán.</p>
            </div>
            <Link to="/checkout" className="btn btn-primary w-full">
              Thanh toán <ArrowRight size={14} />
            </Link>
            <Link to="/menu" className="btn btn-outline w-full">Tiếp tục mua</Link>
          </aside>
        </div>
      )}
    </div>
  )
}
