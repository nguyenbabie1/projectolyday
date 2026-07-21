import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { logout } from '../features/auth/authSlice'
import { getRole, isAdmin, isStaff } from '../features/auth/roles'
import { ShoppingBag, User, LogIn, LogOut, Settings, LayoutGrid, Receipt, AlertTriangle } from 'lucide-react'
import { useMemo, useState } from 'react'

function Header() {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { user, token } = useSelector((s) => s.auth)
  const cartCount = useSelector((s) =>
    s.cart.items.reduce((sum, i) => sum + (i.quantity || 0), 0)
  )
  const [confirmLogout, setConfirmLogout] = useState(false)

  const role = getRole(user)
  const showAdminLink = isAdmin(user)
  const showPosLinks = isStaff(user)

  const navItem = ({ isActive }) =>
    `relative px-3 py-2 text-sm font-medium transition ${
      isActive ? 'text-brand-700' : 'text-gray-600 hover:text-brand-700'
    }`

  const handleLogout = () => {
    dispatch(logout())
    setConfirmLogout(false)
    navigate('/login')
  }

  return (
    <header className="sticky top-0 z-40 border-b border-brand-100 bg-white/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2 text-brand-700">
          <span className="grid h-9 w-9 place-items-center overflow-hidden rounded-xl bg-white shadow">
            <img src="/banner.png" alt="CSOMS" className="h-full w-full object-cover" />
          </span>
          <span className="text-lg font-bold tracking-tight">CSOMS</span>
          <span className="hidden text-xs text-gray-500 sm:inline">Coffee 4.0</span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          <NavLink to="/" end className={navItem}>Trang chủ</NavLink>
          <NavLink to="/menu" className={navItem}>Menu</NavLink>
          {token && <NavLink to="/orders" className={navItem}>Đơn của tôi</NavLink>}
          {showPosLinks && <NavLink to="/pos" className={navItem}>POS</NavLink>}
          {showPosLinks && <NavLink to="/pos/orders" className={navItem}>Đơn POS</NavLink>}
          {showAdminLink && <NavLink to="/admin" className={navItem}>Quản trị</NavLink>}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to="/cart"
            className="relative grid h-10 w-10 place-items-center rounded-xl border border-brand-100 text-brand-700 hover:bg-brand-50"
            aria-label="Giỏ hàng"
          >
            <ShoppingBag size={18} />
            {cartCount > 0 && (
              <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-brand-600 px-1 text-xs font-semibold text-white">
                {cartCount}
              </span>
            )}
          </Link>

          {token ? (
            <div className="flex items-center gap-2">
              <Link
                to="/profile"
                className="hidden items-center gap-2 rounded-xl border border-brand-100 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-brand-50 sm:flex"
              >
                <User size={16} />
                <span className="max-w-[120px] truncate">{user?.fullName || user?.username}</span>
              </Link>
              <button
                onClick={() => setConfirmLogout(true)}
                className="grid h-10 w-10 place-items-center rounded-xl border border-brand-100 text-gray-600 hover:bg-brand-50"
                aria-label="Đăng xuất"
              >
                <LogOut size={16} />
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="flex items-center gap-2 rounded-xl bg-brand-600 px-4 py-2 text-sm font-semibold text-white shadow hover:bg-brand-700"
            >
              <LogIn size={16} /> Đăng nhập
            </Link>
          )}
        </div>
      </div>

      {/* Logout confirmation modal */}
      {confirmLogout && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4">
          <div className="card w-full max-w-md space-y-4 p-6">
            <div className="flex items-center gap-2">
              <AlertTriangle className="text-amber-500" size={20} />
              <h3 className="text-lg font-semibold">Xác nhận đăng xuất</h3>
            </div>
            <p className="text-sm text-gray-600">
              Bạn có chắc chắn muốn đăng xuất khỏi tài khoản
              <b className="ml-1">{user?.username}</b> không?
            </p>
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setConfirmLogout(false)}
                className="btn btn-outline"
              >
                Hủy
              </button>
              <button
                onClick={handleLogout}
                className="btn btn-primary"
              >
                <LogOut size={14} /> Đăng xuất
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}

function Footer() {
  return (
    <footer className="mt-16 border-t border-brand-100 bg-white">
      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-10 text-sm text-gray-600 md:grid-cols-3">
        <div>
          <p className="font-semibold text-brand-700">CSOMS Coffee 4.0</p>
          <p className="mt-2 text-gray-500">
            Hệ thống quản lý bán hàng & đặt cà phê theo chuẩn SRS.
          </p>
        </div>
        <div>
          <p className="font-semibold text-brand-700">Liên kết</p>
          <ul className="mt-2 space-y-1">
            <li><Link to="/menu" className="hover:text-brand-700">Menu</Link></li>
            <li><Link to="/cart" className="hover:text-brand-700">Giỏ hàng</Link></li>
            <li><Link to="/orders" className="hover:text-brand-700">Đơn hàng</Link></li>
          </ul>
        </div>
        <div>
          <p className="font-semibold text-brand-700">Liên hệ</p>
          <p className="mt-2 text-gray-500">support@csoms.vn · 1900-COFFE</p>
        </div>
      </div>
    </footer>
  )
}

export default function Layout() {
  const location = useLocation()
  const isPOS = location.pathname.startsWith('/pos')
  const isAdmin = location.pathname.startsWith('/admin')

  if (isPOS || isAdmin) {
    return (
      <div className="min-h-screen bg-gray-50">
        <main className="px-0 py-0">
          <Outlet />
        </main>
      </div>
    )
  }

  return (
    <div className="flex min-h-screen flex-col bg-brand-50">
      <Header />
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
