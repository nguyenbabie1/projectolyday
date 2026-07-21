import { Plus, Search, ChevronLeft, ChevronRight } from 'lucide-react'

export function PageHeader({ title, subtitle, action }) {
  return (
    <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h1 className="text-2xl font-bold text-brand-800">{title}</h1>
        {subtitle && <p className="text-sm text-gray-600">{subtitle}</p>}
      </div>
      {action}
    </div>
  )
}

export function Toolbar({ search, onSearch, right }) {
  return (
    <div className="mb-4 flex flex-wrap items-center gap-2">
      <div className="relative min-w-[220px] flex-1">
        <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input className="input pl-8" placeholder="Tìm kiếm…" value={search} onChange={(e) => onSearch(e.target.value)} />
      </div>
      {right}
    </div>
  )
}

export function EmptyState({ title, hint }) {
  return (
    <div className="card grid place-items-center gap-2 p-12 text-center text-gray-500">
      <p className="font-semibold text-gray-700">{title}</p>
      {hint && <p className="text-sm">{hint}</p>}
    </div>
  )
}

export function Pagination({ page, totalPages, onPage }) {
  if (totalPages <= 1) return null
  return (
    <div className="flex items-center justify-center gap-2 pt-3">
      <button disabled={page === 0} onClick={() => onPage(Math.max(0, page - 1))} className="btn btn-outline disabled:opacity-50">
        <ChevronLeft size={14} /> Trước
      </button>
      <span className="text-sm text-gray-600">Trang {page + 1} / {totalPages}</span>
      <button
        disabled={page + 1 >= totalPages}
        onClick={() => onPage(page + 1)}
        className="btn btn-outline disabled:opacity-50"
      >
        Sau <ChevronRight size={14} />
      </button>
    </div>
  )
}

export function Modal({ open, onClose, children, title }) {
  if (!open) return null
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4">
      <div className="card w-full max-w-lg p-5">
        <div className="mb-3 flex items-center justify-between">
          <p className="text-lg font-semibold">{title}</p>
          <button onClick={onClose} className="text-gray-500">✕</button>
        </div>
        {children}
      </div>
    </div>
  )
}

export function ConfirmModal({ open, onClose, onConfirm, title, message }) {
  if (!open) return null
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4">
      <div className="card w-full max-w-sm space-y-4 p-5">
        <p className="text-base font-semibold text-gray-900">{title || 'Xác nhận'}</p>
        <p className="text-sm text-gray-600">{message}</p>
        <div className="flex justify-end gap-2">
          <button onClick={onClose} className="btn btn-outline">Hủy</button>
          <button onClick={onConfirm} className="btn btn-danger">Đăng xuất</button>
        </div>
      </div>
    </div>
  )
}

export function SelectField({ label, value, onChange, children }) {
  return (
    <label className="space-y-1">
      <span className="label">{label}</span>
      <select className="input" value={value} onChange={(e) => onChange(e.target.value)}>
        {children}
      </select>
    </label>
  )
}

export function Badge({ tone = 'gray', children }) {
  const map = { gray: 'badge-gray', brand: 'badge-brand', green: 'badge-green', amber: 'badge-amber', red: 'badge-red', blue: 'badge-blue' }
  return <span className={`badge ${map[tone] || 'badge-gray'}`}>{children}</span>
}

export function AddButton(props) {
  return <button {...props} className={`btn btn-primary ${props.className || ''}`}><Plus size={14} /> Thêm</button>
}
