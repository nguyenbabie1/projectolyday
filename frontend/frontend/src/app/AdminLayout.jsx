import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import {
  Coffee, LayoutDashboard, Package, Tags, Ruler, Sparkles, Users, UserCog,
  Boxes, Ticket, BarChart3, LogOut,
} from 'lucide-react'
import { logout } from '../features/auth/authSlice'
import { getRole, isAdmin } from '../features/auth/roles'
import { useState } from 'react'
import { ConfirmModal } from '../app/adminCommon'

const NAV = [
  { to: '/admin', icon: LayoutDashboard, label: 'Dashboard', end: true },
  { to: '/admin/products', icon: Package, label: 'Sản phẩm' },
  { to: '/admin/categories', icon: Tags, label: 'Danh mục' },
  { to: '/admin/sizes', icon: Ruler, label: 'Size' },
  { to: '/admin/toppings', icon: Sparkles, label: 'Topping' },
  { to: '/admin/customers', icon: Users, label: 'Khách hàng' },
  { to: '/admin/staff', icon: UserCog, label: 'Nhân viên' },
  { to: '/admin/inventory', icon: Boxes, label: 'Tồn kho' },
  { to: '/admin/promotions', icon: Ticket, label: 'Khuyến mãi' },
  { to: '/admin/reports', icon: BarChart3, label: 'Báo cáo' },
]

export default function AdminLayout() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { user, token } = useSelector((s) => s.auth)
  const [confirmLogout, setConfirmLogout] = useState(false)
  const location = useLocation()

  if (!token) {
    return (
      <div className="grid min-h-screen place-items-center bg-brand-50">
        <div className="card max-w-md space-y-3 p-8 text-center">
          <div className="mx-auto grid h-12 w-12 place-items-center rounded-xl bg-brand-600 text-white">
            <Coffee size={22} />
          </div>
          <p className="text-lg font-semibold">Vui lòng đăng nhập.</p>
          <Link to="/login" className="btn btn-primary w-full">Đăng nhập</Link>
        </div>
      </div>
    )
  }

  if (!isAdmin(user)) {
    return (
      <div className="grid min-h-screen place-items-center bg-brand-50">
        <div className="card max-w-md space-y-3 p-8 text-center">
          <p className="text-lg font-semibold text-red-600">Không có quyền truy cập.</p>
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

  return (
    <div className="flex min-h-screen bg-brand-50">
      <aside className="hidden w-60 shrink-0 flex-col border-r border-brand-100 bg-white md:flex">
        <div className="flex h-14 items-center gap-2.5 border-b border-brand-100 px-5">
          <span className="grid h-9 w-9 place-items-center overflow-hidden rounded-xl bg-white shadow">
            <img src="/banner.png" alt="CSOMS" className="h-full w-full object-cover" />
          </span>
          <div>
            <p className="text-sm font-bold text-brand-800">CSOMS</p>
            <p className="text-[10px] font-semibold uppercase tracking-wider text-brand-400">Quản trị</p>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto p-3 text-sm">
          <div className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-wider text-gray-400">Menu</div>
          {NAV.map((it) => {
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
                <it.icon size={16} />
                {it.label}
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

      <main className="flex-1 overflow-x-hidden">
        <div className="md:hidden flex items-center justify-between border-b border-brand-100 bg-white px-4 py-3">
          <div className="flex items-center gap-2">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand-600 text-white"><Coffee size={16} /></span>
            <span className="font-bold text-brand-800">Admin</span>
          </div>
          <button onClick={() => setConfirmLogout(true)} className="btn btn-outline py-1.5 px-3"><LogOut size={14} /> Đăng xuất</button>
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
