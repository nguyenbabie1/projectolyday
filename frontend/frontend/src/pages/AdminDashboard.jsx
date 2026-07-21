import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Banknote, ShoppingBag, TrendingUp, Users, UserCog, Package, Boxes, AlertTriangle,
  ArrowUp, ArrowDown, Calendar, Receipt, ChevronRight, ImageIcon,
} from 'lucide-react'
import { api } from '../services/api'

const fmt = (n) => Number(n || 0).toLocaleString('vi-VN') + ' đ'

const RANGES = [
  { value: 'DAY', label: 'Hôm nay' },
  { value: 'WEEK', label: '7 ngày' },
  { value: 'MONTH', label: 'Tháng này' },
  { value: 'YEAR', label: 'Năm nay' },
]

const STATUS_TONE = {
  PENDING: 'bg-amber-100 text-amber-700',
  CONFIRMED: 'bg-blue-100 text-blue-700',
  COMPLETED: 'bg-emerald-100 text-emerald-700',
  CANCELLED: 'bg-red-100 text-red-700',
}

function percentChange(curr, prev) {
  const c = Number(curr) || 0
  const p = Number(prev) || 0
  if (p === 0) return c === 0 ? { value: 0, positive: true } : { value: 100, positive: true }
  const diff = ((c - p) / p) * 100
  return { value: Math.round(diff * 10) / 10, positive: diff >= 0 }
}

export default function AdminDashboard() {
  const [range, setRange] = useState('DAY')
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    api.get('/admin/reports/dashboard', { params: { range } })
      .then((r) => setData(r.data))
      .catch(() => setData(null))
      .finally(() => setLoading(false))
  }, [range])

  const revChange = useMemo(() => percentChange(data?.revenue, data?.previousRevenue), [data])
  const orderChange = useMemo(() => percentChange(data?.orderCount, data?.previousOrderCount), [data])

  const stats = [
    {
      label: 'Doanh thu', value: fmt(data?.revenue), icon: Banknote, color: 'bg-emerald-100 text-emerald-700',
      change: revChange, hint: 'so với kỳ trước',
    },
    {
      label: 'Đơn hàng', value: data?.orderCount ?? 0, icon: ShoppingBag, color: 'bg-blue-100 text-blue-700',
      change: orderChange, hint: 'so với kỳ trước',
    },
    {
      label: 'Giá trị TB / đơn', value: fmt(data?.averageOrderValue), icon: TrendingUp, color: 'bg-amber-100 text-amber-700',
    },
    {
      label: 'Khách hàng', value: data?.customerCount ?? 0, icon: Users, color: 'bg-rose-100 text-rose-700',
    },
  ]

  return (
    <div className="space-y-6 p-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-brand-800">Dashboard</h1>
          <p className="text-sm text-gray-600">Tổng quan hoạt động kinh doanh.</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="inline-flex rounded-xl border border-brand-200 bg-white p-1 text-sm">
            {RANGES.map((r) => (
              <button
                key={r.value}
                onClick={() => setRange(r.value)}
                className={`rounded-lg px-3 py-1.5 transition ${
                  range === r.value ? 'bg-brand-600 text-white shadow' : 'text-gray-600 hover:bg-brand-50'
                }`}
              >
                {r.label}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2 rounded-xl border border-brand-200 bg-white px-3 py-2 text-sm text-gray-700">
            <Calendar size={14} className="text-brand-700" />
            {new Date().toLocaleDateString('vi-VN')}
          </div>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s, i) => (
          <div key={i} className="card flex items-center gap-3 p-4">
            <span className={`grid h-11 w-11 place-items-center rounded-xl ${s.color}`}>
              <s.icon size={20} />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-xs text-gray-500">{s.label}</p>
              <p className="truncate text-lg font-bold text-brand-800">{loading ? '…' : s.value}</p>
              {s.change && !loading && (
                <p className={`mt-0.5 flex items-center gap-1 text-xs ${s.change.positive ? 'text-emerald-700' : 'text-red-700'}`}>
                  {s.change.positive ? <ArrowUp size={11} /> : <ArrowDown size={11} />}
                  {Math.abs(s.change.value)}% <span className="text-gray-400">{s.hint}</span>
                </p>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="card lg:col-span-2 p-5">
          <RevenueChart loading={loading} series={data?.dailyRevenue || []} range={range} />
        </div>

        <div className="card p-5">
          <p className="font-semibold">Cảnh báo & Vận hành</p>
          <div className="mt-3 space-y-3">
            <AlertLink
              to="/admin/inventory" icon={Boxes} tone="amber"
              title="Nguyên liệu sắp hết"
              value={loading ? '…' : (data?.lowStockCount ?? 0)}
              hint="Cần nhập thêm"
            />
            <AlertLink
              to="/admin/products" icon={Package} tone="blue"
              title="Tổng sản phẩm"
              value={loading ? '…' : (data?.productCount ?? 0)}
              hint="Đang kinh doanh"
            />
            <AlertLink
              to="/admin/staff" icon={UserCog} tone="green"
              title="Nhân viên"
              value={loading ? '…' : (data?.staffCount ?? 0)}
              hint="Đang hoạt động"
            />
          </div>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="card lg:col-span-2 p-5">
          <div className="mb-3 flex items-center justify-between">
            <p className="font-semibold">Top sản phẩm bán chạy</p>
            <Link to="/admin/products" className="text-xs font-medium text-brand-700 hover:underline">Xem tất cả</Link>
          </div>
          {!data?.topProducts || data.topProducts.length === 0 ? (
            <div className="grid h-40 place-items-center text-sm text-gray-500">Chưa có dữ liệu.</div>
          ) : (
            <table className="w-full text-sm">
              <thead className="text-left text-xs uppercase tracking-wider text-brand-700">
                <tr>
                  <th className="py-2">Sản phẩm</th>
                  <th className="py-2 text-right">SL</th>
                  <th className="py-2 text-right">Doanh thu</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-100">
                {data.topProducts.map((tp, idx) => (
                  <tr key={tp.productId || idx}>
                    <td className="py-2">
                      <div className="flex items-center gap-2">
                        <span className="grid h-7 w-7 place-items-center rounded-md bg-brand-100 text-brand-700">
                          <ImageIcon size={12} />
                        </span>
                        <span className="font-medium">{tp.productName}</span>
                      </div>
                    </td>
                    <td className="py-2 text-right">{tp.totalQuantity}</td>
                    <td className="py-2 text-right font-semibold text-brand-700">{fmt(tp.totalRevenue)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        <div className="card p-5">
          <div className="mb-3 flex items-center justify-between">
            <p className="font-semibold">Đơn hàng gần đây</p>
            <Link to="/admin/reports" className="text-xs font-medium text-brand-700 hover:underline">Báo cáo</Link>
          </div>
          {!data?.recentOrders || data.recentOrders.length === 0 ? (
            <div className="grid h-40 place-items-center text-sm text-gray-500">Chưa có đơn hàng.</div>
          ) : (
            <ul className="space-y-2">
              {data.recentOrders.map((o) => (
                <li key={o.id} className="flex items-center gap-3 rounded-xl bg-brand-50/50 px-3 py-2">
                  <span className="grid h-9 w-9 place-items-center rounded-lg bg-white text-brand-700">
                    <Receipt size={15} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{o.orderCode}</p>
                    <p className="truncate text-xs text-gray-500">
                      {o.customerName || 'Khách vãng lai'} · {o.createdAt ? new Date(o.createdAt).toLocaleString('vi-VN') : '—'}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-brand-700">{fmt(o.finalAmount)}</p>
                    <span className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-semibold ${STATUS_TONE[o.status] || 'bg-gray-100 text-gray-700'}`}>
                      {o.status}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  )
}

function AlertLink({ to, icon: Icon, tone, title, value, hint }) {
  const toneClass = tone === 'amber' ? 'text-amber-700 bg-amber-100'
    : tone === 'red' ? 'text-red-700 bg-red-100'
    : tone === 'green' ? 'text-emerald-700 bg-emerald-100'
    : 'text-brand-700 bg-brand-100'
  return (
    <Link to={to} className="flex items-center gap-3 rounded-xl border border-brand-100 p-2.5 transition hover:bg-brand-50">
      <span className={`grid h-9 w-9 place-items-center rounded-lg ${toneClass}`}>
        <Icon size={16} />
      </span>
      <div className="flex-1">
        <p className="text-sm font-medium">{title}</p>
        <p className="text-xs text-gray-500">{hint}</p>
      </div>
      <span className="text-base font-bold text-brand-800">{value}</span>
      <ChevronRight size={14} className="text-gray-400" />
    </Link>
  )
}

function RevenueChart({ loading, series, range }) {
  const points = series.slice(-14)
  const maxRevenue = points.reduce((m, p) => Math.max(m, Number(p.revenue) || 0), 0)
  const W = 600, H = 200, P = 24
  const innerW = W - P * 2
  const innerH = H - P * 2

  const bars = points.length === 0 ? [] : points.map((d, i) => {
    const w = innerW / points.length
    const x = P + i * w + w * 0.15
    const bw = w * 0.7
    const h = maxRevenue === 0 ? 0 : (Number(d.revenue) / maxRevenue) * innerH
    const y = P + (innerH - h)
    return { x, y, w: bw, h, label: d.date, value: d.revenue, count: d.orderCount }
  })

  let trendInfo = null
  if (points.length >= 2) {
    const half = Math.floor(points.length / 2)
    const firstHalf = points.slice(0, half).reduce((s, p) => s + Number(p.revenue || 0), 0)
    const secondHalf = points.slice(half).reduce((s, p) => s + Number(p.revenue || 0), 0)
    trendInfo = percentChange(secondHalf, firstHalf)
  }

  return (
    <div>
      <div className="mb-3 flex items-center justify-between">
        <div>
          <p className="font-semibold">Doanh thu theo ngày</p>
          <p className="text-xs text-gray-500">Trong khoảng thời gian đã chọn.</p>
        </div>
        {trendInfo && (
          <span className={`flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium ${trendInfo.positive ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'}`}>
            {trendInfo.positive ? <ArrowUp size={11} /> : <ArrowDown size={11} />}
            {Math.abs(trendInfo.value)}% so với nửa kỳ trước
          </span>
        )}
      </div>
      {loading ? (
        <div className="grid h-48 place-items-center text-sm text-gray-500">Đang tải…</div>
      ) : bars.length === 0 ? (
        <div className="grid h-48 place-items-center text-sm text-gray-500">Chưa có dữ liệu doanh thu.</div>
      ) : (
        <div className="relative">
          <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label="Biểu đồ doanh thu">
            <line x1={P} y1={H - P} x2={W - P} y2={H - P} stroke="#e5e7eb" strokeWidth="1" />
            <line x1={P} y1={P} x2={P} y2={H - P} stroke="#e5e7eb" strokeWidth="1" />
            {[0.25, 0.5, 0.75].map((t, i) => {
              const y = P + innerH * (1 - t)
              return <line key={i} x1={P} y1={y} x2={W - P} y2={y} stroke="#f3f4f6" strokeWidth="1" strokeDasharray="3 3" />
            })}
            {bars.map((b, i) => {
              const labelDate = b.label ? new Date(b.label) : null
              const labelTxt = labelDate ? `${labelDate.getDate()}/${labelDate.getMonth() + 1}` : ''
              return (
                <g key={i}>
                  <rect x={b.x} y={b.y} width={b.w} height={b.h} rx="4" fill="url(#brandGrad)" />
                  <text x={b.x + b.w / 2} y={H - P + 14} textAnchor="middle" fontSize="9" fill="#9ca3af">
                    {labelTxt}
                  </text>
                </g>
              )
            })}
            <defs>
              <linearGradient id="brandGrad" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="#10b981" />
                <stop offset="100%" stopColor="#34d399" />
              </linearGradient>
            </defs>
          </svg>
          <div className="mt-2 flex flex-wrap gap-3 text-xs text-gray-500">
            <span className="flex items-center gap-1"><span className="inline-block h-3 w-3 rounded-sm" style={{ background: 'linear-gradient(180deg, #10b981, #34d399)' }} /> Doanh thu</span>
            <span>Hiển thị {points.length} mốc gần nhất.</span>
          </div>
        </div>
      )}
      {range === 'YEAR' && points.length <= 1 && (
        <p className="mt-2 text-xs text-amber-600">
          <AlertTriangle size={11} className="-mt-0.5 mr-1 inline" />
          Dữ liệu năm hiện tại còn ít — chọn "Tháng này" hoặc "7 ngày" để xem chi tiết hơn.
        </p>
      )}
    </div>
  )
}
