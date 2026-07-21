import { useEffect, useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { Search, Coffee, Filter, ChevronLeft, ChevronRight, Zap } from 'lucide-react'
import { fetchCategories, fetchProducts, fetchSizes, fetchToppings } from '../features/products/productsSlice'
import { addItem } from '../features/cart/cartSlice'

const fmt = (n) => Number(n || 0).toLocaleString('vi-VN') + ' đ'

export default function Menu() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [params, setParams] = useSearchParams()
  const { items, loading, totalElements, categories, sizes } = useSelector((s) => s.products)

  const initialCategory = params.get('categoryId') ? Number(params.get('categoryId')) : ''
  const initialKeyword = params.get('keyword') || ''
  const initialPage = params.get('page') ? Number(params.get('page')) : 0

  const [keyword, setKeyword] = useState(initialKeyword)
  const [categoryId, setCategoryId] = useState(initialCategory)
  const [page, setPage] = useState(initialPage)
  const size = 9

  useEffect(() => { dispatch(fetchCategories()); dispatch(fetchSizes()); dispatch(fetchToppings()) }, [dispatch])

  useEffect(() => {
    const next = {}
    if (categoryId) next.categoryId = categoryId
    if (keyword) next.keyword = keyword
    if (page) next.page = page
    setParams(next, { replace: true })

    dispatch(fetchProducts({ keyword, categoryId: categoryId || null, page, size }))
  }, [dispatch, categoryId, keyword, page])

  const totalPages = useMemo(() => Math.max(1, Math.ceil((totalElements || 0) / size)), [totalElements])

  const handleBuyNow = (e, product) => {
    e.preventDefault()
    e.stopPropagation()
    const defaultSize = sizes.length > 0 ? sizes[0] : null
    dispatch(addItem({
      productId: product.id,
      productName: product.name,
      imageUrl: product.imageUrl || '',
      sizeId: defaultSize?.id || null,
      sizeName: defaultSize?.name || 'Mặc định',
      unitPrice: Number(product.basePrice || 0) + Number(defaultSize?.extraPrice || 0),
      toppingIds: [],
      toppingPrice: 0,
      quantity: 1,
    }))
    navigate('/checkout')
  }

  return (
    <div className="grid gap-6 md:grid-cols-[260px_1fr]">
      {/* Filters */}
      <aside className="card sticky top-20 h-fit p-4">
        <div className="mb-3 flex items-center gap-2 text-brand-700">
          <Filter size={16} />
          <h3 className="font-semibold">Bộ lọc</h3>
        </div>

        <div className="space-y-1">
          <p className="label">Tìm kiếm</p>
          <div className="relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              className="input pl-8"
              placeholder="Tên món…"
              value={keyword}
              onChange={(e) => { setKeyword(e.target.value); setPage(0) }}
            />
          </div>
        </div>

        <div className="mt-4 space-y-1">
          <p className="label">Danh mục</p>
          <button
            onClick={() => { setCategoryId(''); setPage(0) }}
            className={`block w-full rounded-lg px-3 py-2 text-left text-sm ${
              !categoryId ? 'bg-brand-100 text-brand-800' : 'hover:bg-brand-50 text-gray-700'
            }`}
          >
            Tất cả
          </button>
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => { setCategoryId(c.id); setPage(0) }}
              className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm ${
                categoryId === c.id ? 'bg-brand-100 text-brand-800' : 'hover:bg-brand-50 text-gray-700'
              }`}
            >
              <span>{c.name}</span>
            </button>
          ))}
        </div>
      </aside>

      {/* Listing */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-brand-800">Menu</h1>
            <p className="text-sm text-gray-600">
              {loading ? 'Đang tải…' : `${totalElements} sản phẩm`}
            </p>
          </div>
          <Link to="/cart" className="btn btn-outline">
            Xem giỏ hàng
          </Link>
        </div>

        {loading ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="card animate-pulse">
                <div className="aspect-square w-full bg-brand-50" />
                <div className="p-4 space-y-2">
                  <div className="h-4 w-2/3 rounded bg-brand-100" />
                  <div className="h-3 w-1/3 rounded bg-brand-100" />
                </div>
              </div>
            ))}
          </div>
        ) : items.length === 0 ? (
          <div className="card grid place-items-center p-12 text-gray-500">
            Không có sản phẩm phù hợp.
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((p) => (
              <Link
                key={p.id}
                to={`/products/${p.id}`}
                className="card overflow-hidden transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="aspect-square w-full bg-brand-50">
                  {p.imageUrl ? (
                    <img src={p.imageUrl} alt={p.name} className="h-full w-full object-cover" />
                  ) : (
                    <div className="grid h-full w-full place-items-center text-brand-300">
                      <Coffee size={48} />
                    </div>
                  )}
                </div>
                <div className="p-4">
                  {p.category?.name && (
                    <span className="badge badge-brand mb-2">{p.category.name}</span>
                  )}
                  <h3 className="line-clamp-1 font-semibold">{p.name}</h3>
                  <div className="mt-2 flex items-center justify-between">
                    <span className="font-semibold text-brand-700">{fmt(p.basePrice)}</span>
                    <span className="text-xs text-gray-500">{p.status}</span>
                  </div>
                  <button
                    onClick={(e) => handleBuyNow(e, p)}
                    className="btn btn-primary btn-sm mt-3 w-full"
                  >
                    <Zap size={12} /> Mua ngay
                  </button>
                </div>
              </Link>
            ))}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-2 pt-2">
            <button
              disabled={page === 0}
              onClick={() => setPage((p) => Math.max(0, p - 1))}
              className="btn btn-outline disabled:opacity-50"
            >
              <ChevronLeft size={14} /> Trước
            </button>
            <span className="text-sm text-gray-600">
              Trang {page + 1} / {totalPages}
            </span>
            <button
              disabled={page + 1 >= totalPages}
              onClick={() => setPage((p) => p + 1)}
              className="btn btn-outline disabled:opacity-50"
            >
              Sau <ChevronRight size={14} />
            </button>
          </div>
        )}
      </section>
    </div>
  )
}
