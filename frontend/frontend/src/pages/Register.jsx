import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Coffee, Loader2, UserPlus, AlertCircle } from 'lucide-react'
import { api } from '../services/api'

const fmt = (n) => Number(n || 0).toLocaleString('vi-VN') + ' đ'

export default function Register() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ fullName: '', username: '', email: '', phone: '', password: '', confirmPassword: '' })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [fieldErrors, setFieldErrors] = useState({})

  const update = (k) => (e) => {
    setForm((f) => ({ ...f, [k]: e.target.value }))
    setFieldErrors((fe) => ({ ...fe, [k]: null }))
  }

  const validate = () => {
    const errs = {}
    if (!form.username.trim()) errs.username = 'Tên đăng nhập không được để trống'
    else if (form.username.trim().length < 4) errs.username = 'Tên đăng nhập phải có ít nhất 4 ký tự'
    if (!form.password) errs.password = 'Mật khẩu không được để trống'
    else if (form.password.length < 6) errs.password = 'Mật khẩu phải có ít nhất 6 ký tự'
    if (!form.confirmPassword) errs.confirmPassword = 'Xác nhận mật khẩu không được để trống'
    else if (form.password !== form.confirmPassword) errs.confirmPassword = 'Mật khẩu xác nhận không khớp'
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Email không hợp lệ'
    if (form.phone && !/^(0[1-9][0-9]{8})$/.test(form.phone.trim())) errs.phone = 'Số điện thoại phải có 10 số, bắt đầu bằng 0'
    setFieldErrors(errs)
    return Object.keys(errs).length === 0
  }

  const submit = async (e) => {
    e.preventDefault()
    setError(null)
    if (!validate()) return
    setLoading(true)
    try {
      await api.post('/auth/register', {
        username: form.username.trim(),
        password: form.password,
      })
      navigate('/login')
    } catch (err) {
      const msg = err.response?.data?.message || err.response?.data || err.message || 'Đăng ký thất bại'
      if (typeof msg === 'object') {
        setError(JSON.stringify(msg))
      } else {
        setError(msg)
      }
    } finally {
      setLoading(false)
    }
  }

  const FieldError = ({ name }) =>
    fieldErrors[name] ? (
      <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
        <AlertCircle size={12} /> {fieldErrors[name]}
      </p>
    ) : null

  return (
    <div className="mx-auto grid min-h-[70vh] max-w-md place-items-center">
      <div className="w-full space-y-5">
        <div className="text-center">
          <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-brand-600 text-white shadow">
            <Coffee size={22} />
          </div>
          <h1 className="mt-3 text-2xl font-bold text-brand-800">Đăng ký tài khoản</h1>
          <p className="text-sm text-gray-600">Tạo tài khoản để đặt hàng nhanh hơn.</p>
        </div>

        <form onSubmit={submit} className="card space-y-3 p-6">
          <label className="space-y-1">
            <span className="label">Họ tên <span className="text-gray-400">(không bắt buộc)</span></span>
            <input className={`input ${fieldErrors.fullName ? 'border-red-400' : ''}`} value={form.fullName} onChange={update('fullName')} placeholder="Nguyễn Văn A" />
            <FieldError name="fullName" />
          </label>
          <label className="space-y-1">
            <span className="label">Tên đăng nhập <span className="text-red-500">*</span></span>
            <input className={`input ${fieldErrors.username ? 'border-red-400' : ''}`} value={form.username} onChange={update('username')} placeholder="username" />
            <FieldError name="username" />
          </label>
          <label className="space-y-1">
            <span className="label">Email <span className="text-gray-400">(không bắt buộc)</span></span>
            <input type="email" className={`input ${fieldErrors.email ? 'border-red-400' : ''}`} value={form.email} onChange={update('email')} placeholder="email@example.com" />
            <FieldError name="email" />
          </label>
          <label className="space-y-1">
            <span className="label">Số điện thoại <span className="text-gray-400">(không bắt buộc)</span></span>
            <input className={`input ${fieldErrors.phone ? 'border-red-400' : ''}`} value={form.phone} onChange={update('phone')} placeholder="0912345678" />
            <FieldError name="phone" />
          </label>
          <label className="space-y-1">
            <span className="label">Mật khẩu <span className="text-red-500">*</span></span>
            <input type="password" className={`input ${fieldErrors.password ? 'border-red-400' : ''}`} value={form.password} onChange={update('password')} placeholder="••••••" />
            <FieldError name="password" />
          </label>
          <label className="space-y-1">
            <span className="label">Xác nhận mật khẩu <span className="text-red-500">*</span></span>
            <input type="password" className={`input ${fieldErrors.confirmPassword ? 'border-red-400' : ''}`} value={form.confirmPassword} onChange={update('confirmPassword')} placeholder="••••••" />
            <FieldError name="confirmPassword" />
          </label>

          {error && (
            <div className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700 flex items-start gap-2">
              <AlertCircle size={14} className="mt-0.5 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <button disabled={loading} type="submit" className="btn btn-primary w-full">
            {loading ? <Loader2 className="animate-spin" size={16} /> : <UserPlus size={16} />}
            {loading ? 'Đang tạo…' : 'Đăng ký'}
          </button>

          <p className="text-center text-sm text-gray-600">
            Đã có tài khoản?{' '}
            <Link to="/login" className="font-medium text-brand-700 hover:underline">
              Đăng nhập
            </Link>
          </p>
        </form>
      </div>
    </div>
  )
}
