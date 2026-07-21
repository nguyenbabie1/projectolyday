import { useEffect, useState } from 'react'
import { Banknote, ShoppingBag, TrendingUp, FileBarChart, Receipt, ImageIcon, Calendar } from 'lucide-react'
import { api } from '../services/api'
import { PageHeader, EmptyState } from '../app/adminCommon'

const fmt = (n) => Number(n || 0).toLocaleString('vi-VN') + ' đ'

const TABS = [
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

export default function AdminReports() {
  const [tab, setTab] = useState('DAY')
  const [report, setReport] = useState(null)
  const [recent, setRecent] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    api.get('/admin/reports/revenue', { params: { range: tab } })
      .then((r) => setReport(r.data || null))
      .catch(() => setReport(null))
      .finally(() => setLoading(false))
  }, [tab])

  useEffect(() => {
    api.get('/admin/reports/dashboard', { params: { range: tab } })
      .then((r) => setRecent(r.data?.recentOrders || []))
      .catch(() => setRecent([]))
  }, [tab])

  const cards = [
    { label: 'Doanh thu', value: fmt(report?.revenue), icon: Banknote, color: 'bg-emerald-100 text-emerald-700' },
    { label: 'Đơn hàng', value: report?.orderCount ?? 0, icon: ShoppingBag, color: 'bg-blue-100 text-blue-700' },
    { label: 'Giá trị TB', value: fmt(report?.averageOrderValue), icon: TrendingUp, color: 'bg-amber-100 text-amber-700' },
  ]

  return (
    <div className="p-6">
      <PageHeader title="Báo cáo doanh thu" subtitle="Thống kê theo khoảng thời gian." />

      <div className="mb-4 flex flex-wrap items-center gap-2">
        <div className="inline-flex rounded-xl border border-brand-200 bg-white p-1 text-sm">
          {TABS.map((t) => (
            <button
              key={t.value}
              onClick={() => setTab(t.value)}
              className={`rounded-lg px-4 py-1.5 transition ${
                tab === t.value ? 'bg-brand-600 text-white shadow' : 'text-gray-600 hover:bg-brand-50'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
        <span className="ml-auto flex items-center gap-2 rounded-xl border border-brand-200 bg-white px-3 py-2 text-sm text-gray-600">
          <Calendar size={14} className="text-brand-700" />
          Khoảng: {TABS.find((t) => t.value === tab)?.label}
        </span>
      </div>

      {loading ? (
        <div className="card p-12 text-center text-gray-500">Đang tải…</div>
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-3">
            {cards.map((c, i) => (
              <div key={i} className="card flex items-center gap-3 p-4">
                <span className={`grid h-11 w-11 place-items-center rounded-xl ${c.color}`}>
                  <c.icon size={20} />
                </span>
                <div>
                  <p className="text-xs text-gray-500">{c.label}</p>
                  <p className="text-lg font-bold text-brand-800">{c.value}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-5 grid gap-4 lg:grid-cols-3">
            <div className="card lg:col-span-2 p-5">
              <div className="mb-3 flex items-center justify-between">
                <p className="font-semibold">Top sản phẩm bán chạy</p>
                <FileBarChart size={16} className="text-brand-700" />
              </div>
              {!report?.topProducts || report.topProducts.length === 0 ? (
                <EmptyState title="Chưa có dữ liệu bán hàng" />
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
                    {report.topProducts.map((tp) => (
                      <tr key={tp.productId}>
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
                <Receipt size={16} className="text-brand-700" />
              </div>
              {recent.length === 0 ? (
                <div className="grid h-40 place-items-center text-sm text-gray-500">Chưa có đơn.</div>
              ) : (
                <ul className="space-y-2">
                  {recent.slice(0, 6).map((o) => (
                    <li key={o.id} className="flex items-center gap-3 rounded-xl bg-brand-50/50 px-3 py-2">
                      <span className="grid h-8 w-8 place-items-center rounded-lg bg-white text-brand-700">
                        <Receipt size={14} />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium">{o.orderCode}</p>
                        <p className="truncate text-xs text-gray-500">
                          {o.customerName || 'Khách vãng lai'} · {o.createdAt ? new Date(o.createdAt).toLocaleString('vi-VN') : '—'}
                        </p>
                      </div>
                      <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${STATUS_TONE[o.status] || 'bg-gray-100 text-gray-700'}`}>
                        {o.status}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  )
}
