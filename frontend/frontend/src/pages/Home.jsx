import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { Coffee, Clock, MapPin, Phone, Sparkles, ChevronRight, ShoppingBag, ShieldCheck, Truck } from 'lucide-react'
import { api } from '../services/api'

const fmt = (n) => Number(n || 0).toLocaleString('vi-VN') + ' đ'

export default function Home() {
  const [categories, setCategories] = useState([])
  const [featured, setFeatured] = useState([])

  useEffect(() => {
    api.get('/categories').then((r) => setCategories(r.data)).catch(() => {})
    api.get('/products', { params: { size: 8 } }).then((r) => {
      setFeatured(r.data.content || r.data || [])
    }).catch(() => {})
  }, [])

  return (
    <div className="space-y-12">
    {/* Hero */}
<section className="relative overflow-hidden rounded-3xl text-white shadow-sm">
  {/* Ảnh nền */}
  <img
    src="/logo.png"
    alt="CSOMS Coffee 4.0"
    className="absolute inset-0 h-full w-full object-cover"
  />

  {/* 👇 CHỖ NÀY — thay overlay cũ bằng overlay mới */}
  <div className="absolute inset-0 bg-gradient-to-r from-brand-700/60 via-brand-600/40 to-transparent" />

  {/* Nội dung */}
  <div className="relative z-10 flex flex-col justify-center gap-4 p-8 md:p-12 md:max-w-2xl">
    <span className="inline-flex w-fit items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-medium backdrop-blur">
      <Sparkles size={14} /> CSOMS Coffee 4.0
    </span>
    <h1 className="text-3xl font-bold leading-tight drop-shadow-md md:text-5xl">
      Cà phê Trung Nguyên – Hương vị đậm chất, dịch vụ 4.0
    </h1>
    <p className="max-w-xl text-sm text-white/90 md:text-base">
      Hệ thống đặt hàng, thanh toán và quản lý bán hàng dành cho khách hàng, nhân viên
      và quản trị viên — tất cả trong một.
    </p>
    <div className="mt-2 flex flex-wrap gap-3">
      <Link to="/menu" className="btn bg-white !text-brand-700 hover:bg-brand-50">
        <Coffee size={16} /> Xem menu
      </Link>
      <Link to="/pos" className="btn border border-white/40 bg-transparent text-white hover:bg-white/10">
        Mở POS <ChevronRight size={16} />
      </Link>
    </div>
  </div>
</section>

      {/* Bộ lọc danh mục nhanh */}
      {categories.length > 0 && (
        <section>
          <div className="mb-4 flex items-end justify-between">
            <div>
              <h2 className="text-xl font-semibold text-brand-800">Khám phá theo danh mục</h2>
              <p className="text-sm text-gray-600">Chọn nhanh loại đồ uống bạn yêu thích.</p>
            </div>
            <Link to="/menu" className="text-sm font-medium text-brand-700 hover:underline">
              Xem tất cả →
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {categories.slice(0, 8).map((c) => (
              <Link
                key={c.id}
                to={`/menu?categoryId=${c.id}`}
                className="card flex items-center gap-3 p-4 transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-100 text-brand-700">
                  <Coffee size={18} />
                </span>
                <span className="font-medium text-gray-800">{c.name}</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Sản phẩm nổi bật */}
      {featured.length > 0 && (
        <section>
          <div className="mb-4 flex items-end justify-between">
            <div>
              <h2 className="text-xl font-semibold text-brand-800">Nổi bật</h2>
              <p className="text-sm text-gray-600">Gợi ý dành cho bạn hôm nay.</p>
            </div>
            <Link to="/menu" className="text-sm font-medium text-brand-700 hover:underline">
              Xem menu →
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((p) => (
              <Link key={p.id} to={`/products/${p.id}`} className="card overflow-hidden transition hover:-translate-y-0.5 hover:shadow-md">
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
                  <h3 className="line-clamp-1 font-semibold">{p.name}</h3>
                  <p className="mt-1 text-sm text-brand-700">{fmt(p.basePrice)}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* USP */}
      <section className="grid gap-4 md:grid-cols-3">
        {[
          { icon: ShoppingBag, title: 'Đặt hàng nhanh', desc: 'Chọn size, topping và thanh toán chỉ trong vài bước.' },
          { icon: Truck, title: 'Giao hàng tận nơi', desc: 'Hỗ trợ DINE_IN, TAKEAWAY và DELIVERY linh hoạt.' },
          { icon: ShieldCheck, title: 'Vận hành 4.0', desc: 'POS, dashboard và báo cáo realtime cho quản trị viên.' },
        ].map((it, idx) => (
          <div key={idx} className="card flex gap-4 p-5">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-100 text-brand-700">
              <it.icon size={20} />
            </span>
            <div>
              <p className="font-semibold text-gray-800">{it.title}</p>
              <p className="text-sm text-gray-600">{it.desc}</p>
            </div>
          </div>
        ))}
      </section>

      {/* Footer nội dung */}
      <section className="grid gap-4 rounded-2xl border border-brand-100 bg-white p-6 md:grid-cols-3">
        <div className="flex items-start gap-3">
          <MapPin className="mt-0.5 text-brand-700" size={18} />
          <div>
            <p className="font-medium">Địa chỉ</p>
            <p className="text-sm text-gray-600">Hà Nội, tòa Landmark 72</p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <Clock className="mt-0.5 text-brand-700" size={18} />
          <div>
            <p className="font-medium">Giờ mở cửa</p>
            <p className="text-sm text-gray-600">7:00 – 22:00 mỗi ngày</p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <Phone className="mt-0.5 text-brand-700" size={18} />
          <div>
            <p className="font-medium">Hotline</p>
            <p className="text-sm text-gray-600">1900-COFFE (2633)</p>
          </div>
        </div>
      </section>
    </div>
  )
}
