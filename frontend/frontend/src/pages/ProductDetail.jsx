import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { Coffee, Minus, Plus, ShoppingBag, ArrowLeft } from 'lucide-react'
import { addItem } from '../features/cart/cartSlice'
import { fetchSizes, fetchToppings } from '../features/products/productsSlice'
import { api } from '../services/api'

const fmt = (n) => Number(n || 0).toLocaleString('vi-VN') + ' đ'

export default function ProductDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const dispatch = useDispatch()

  const [product, setProduct] = useState(null)
  const [category, setCategory] = useState(null)
  const [error, setError] = useState(null)
  const [sizeId, setSizeId] = useState(null)
  const [toppingIds, setToppingIds] = useState([])
  const [quantity, setQuantity] = useState(1)
  const [added, setAdded] = useState(false)

  const { sizes, toppings } = useSelector((s) => s.products)

  useEffect(() => { dispatch(fetchSizes()); dispatch(fetchToppings()) }, [dispatch])

  useEffect(() => {
    setError(null); setProduct(null); setCategory(null); setSizeId(null); setToppingIds([])
    const offset = (Number(id) - 1) % Math.max(1, Number(id) || 1)
    api.get('/products', { params: { size: 100 } })
      .then(({ data }) => {
        const list = data.content || data || []
        const found = list.find((p) => String(p.id) === String(id))
        if (!found) { setError('Không tìm thấy sản phẩm'); return }
        setProduct(found); setCategory(found.category)
      })
      .catch(() => setError('Không thể tải sản phẩm'))
  }, [id])

  const toppingList = useMemo(
    () => toppingIds.map((tid) => toppings.find((t) => t.id === tid)).filter(Boolean),
    [toppingIds, toppings]
  )

  const toppingFee = toppingList.reduce((s, t) => s + Number(t.extraPrice || 0), 0)
  const sizeFee = useMemo(
    () => (sizeId ? Number(sizes.find((s) => s.id === sizeId)?.extraPrice || 0) : 0),
    [sizeId, sizes]
  )

  const unitPrice = Number(product?.basePrice || 0) + sizeFee + toppingFee
  const total = unitPrice * quantity

  const toggleTopping = (tId) =>
    setToppingIds((prev) => (prev.includes(tId) ? prev.filter((x) => x !== tId) : [...prev, tId]))

  const handleAdd = () => {
    const sizeObj = sizes.find((s) => s.id === sizeId)
    dispatch(addItem({
      productId: product.id,
      productName: product.name,
      imageUrl: product.imageUrl || '',
      sizeId: sizeId || null,
      sizeName: sizeObj?.name || 'Mặc định',
      unitPrice: Number(product.basePrice || 0) + sizeFee,
      toppingIds,
      toppingPrice: toppingFee,
      quantity,
    }))
    setAdded(true)
    setTimeout(() => setAdded(false), 1500)
  }

  const handleBuyNow = () => {
    const sizeObj = sizes.find((s) => s.id === sizeId)
    dispatch(addItem({
      productId: product.id,
      productName: product.name,
      imageUrl: product.imageUrl || '',
      sizeId: sizeId || null,
      sizeName: sizeObj?.name || 'Mặc định',
      unitPrice: Number(product.basePrice || 0) + sizeFee,
      toppingIds,
      toppingPrice: toppingFee,
      quantity,
    }))
    navigate('/checkout')
  }

  if (error) {
    return (
      <div className="card mx-auto max-w-md p-8 text-center">
        <p className="text-lg font-semibold text-red-600">{error}</p>
        <button onClick={() => navigate('/menu')} className="btn btn-outline mt-4">
          <ArrowLeft size={14} /> Quay lại menu
        </button>
      </div>
    )
  }
  if (!product) return <div className="card grid h-60 place-items-center text-gray-500">Đang tải…</div>

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="card overflow-hidden">
        <div className="grid aspect-square place-items-center bg-brand-50">
          {product.imageUrl ? (
            <img src={product.imageUrl} alt={product.name} className="h-full w-full object-cover" />
          ) : (
            <Coffee size={96} className="text-brand-300" />
          )}
        </div>
      </div>

      <div className="space-y-5">
        <div>
          {category?.name && <span className="badge badge-brand">{category.name}</span>}
          <h1 className="mt-2 text-3xl font-bold text-brand-800">{product.name}</h1>
          <p className="mt-1 text-2xl font-semibold text-brand-700">{fmt(product.basePrice)}</p>
          <p className="mt-2 text-sm text-gray-600">{product.status === 'ACTIVE' ? 'Đang bán' : 'Ngừng bán'}</p>
        </div>

        {/* Size */}
        <div>
          <p className="label mb-2">Chọn size</p>
          <div className="flex flex-wrap gap-2">
            {sizes.map((s) => (
              <button
                key={s.id}
                onClick={() => setSizeId(s.id)}
                className={`rounded-xl border px-3 py-1.5 text-sm transition ${
                  sizeId === s.id
                    ? 'border-brand-600 bg-brand-100 text-brand-800'
                    : 'border-brand-200 text-gray-700 hover:bg-brand-50'
                }`}
              >
                {s.name} {s.extraPrice ? `(+${fmt(s.extraPrice)})` : ''}
              </button>
            ))}
          </div>
        </div>

        {/* Topping */}
        {toppings.length > 0 && (
          <div>
            <p className="label mb-2">Topping</p>
            <div className="flex flex-wrap gap-2">
              {toppings.map((t) => {
                const active = toppingIds.includes(t.id)
                return (
                  <button
                    key={t.id}
                    onClick={() => toggleTopping(t.id)}
                    className={`rounded-xl border px-3 py-1.5 text-sm transition ${
                      active
                        ? 'border-brand-600 bg-brand-100 text-brand-800'
                        : 'border-brand-200 text-gray-700 hover:bg-brand-50'
                    }`}
                  >
                    {t.name} {t.extraPrice ? `(+${fmt(t.extraPrice)})` : ''}
                  </button>
                )
              })}
            </div>
          </div>
        )}

        {/* Quantity */}
        <div>
          <p className="label mb-2">Số lượng</p>
          <div className="inline-flex items-center rounded-xl border border-brand-200">
            <button onClick={() => setQuantity((q) => Math.max(1, q - 1))} className="btn btn-ghost !px-3">
              <Minus size={14} />
            </button>
            <span className="min-w-[40px] text-center font-semibold">{quantity}</span>
            <button onClick={() => setQuantity((q) => q + 1)} className="btn btn-ghost !px-3">
              <Plus size={14} />
            </button>
          </div>
        </div>

        {/* Summary */}
        <div className="rounded-2xl border border-brand-100 bg-white p-4">
          <div className="space-y-1 text-sm">
            <Row k="Size phụ thu" v={fmt(sizeFee)} />
            <Row k="Topping" v={fmt(toppingFee)} />
            <div className="my-1 border-t border-dashed border-brand-100" />
            <Row k="Đơn giá" v={fmt(unitPrice)} bold />
            <Row k={`Tổng (×${quantity})`} v={fmt(total)} big />
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <button onClick={handleAdd} className="btn btn-outline">
            <ShoppingBag size={16} /> Thêm vào giỏ
          </button>
          <button onClick={handleBuyNow} className="btn btn-primary">
            Mua ngay
          </button>
        </div>

        {added && (
          <div className="rounded-xl bg-emerald-50 px-4 py-2 text-sm text-emerald-700">
            Đã thêm vào giỏ hàng.
          </div>
        )}
      </div>
    </div>
  )
}

function Row({ k, v, bold, big }) {
  return (
    <div className={`flex items-center justify-between ${bold ? 'font-semibold' : 'text-gray-600'} ${big ? 'text-lg text-brand-700 font-bold' : ''}`}>
      <span>{k}</span>
      <span>{v}</span>
    </div>
  )
}
