import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { Coffee, LogIn, Loader2 } from 'lucide-react'
import { setCredentials } from '../features/auth/authSlice'
import { api } from '../services/api'

export default function Login() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const submit = async (e) => {
    e.preventDefault()
    setLoading(true); setError(null)
    try {
      const { data } = await api.post('/auth/login', { username, password })
      dispatch(setCredentials({ user: data.user, token: data.token }))
      const role = data?.user?.roleName || data?.user?.role?.roleName || data?.user?.role
      if (role === 'ADMIN') navigate('/admin')
      else if (role === 'STAFF') navigate('/pos')
      else navigate('/')
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Đăng nhập thất bại')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="mx-auto grid min-h-[70vh] max-w-md place-items-center">
      <div className="w-full space-y-5">
        <div className="text-center">
          <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-brand-600 text-white shadow">
            <Coffee size={22} />
          </div>
          <h1 className="mt-3 text-2xl font-bold text-brand-800">Đăng nhập</h1>
          <p className="text-sm text-gray-600">Chào mừng bạn quay lại với CSOMS.</p>
        </div>

        <form onSubmit={submit} className="card space-y-3 p-6">
          <label className="space-y-1">
            <span className="label">Tên đăng nhập</span>
            <input
              className="input"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoComplete="username"
              required
            />
          </label>
          <label className="space-y-1">
            <span className="label">Mật khẩu</span>
            <input
              type="password"
              className="input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              required
            />
          </label>

          {error && (
            <div className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">{error}</div>
          )}

          <button type="submit" disabled={loading} className="btn btn-primary w-full">
            {loading ? <Loader2 className="animate-spin" size={16} /> : <LogIn size={16} />}
            {loading ? 'Đang đăng nhập…' : 'Đăng nhập'}
          </button>

          <p className="text-center text-sm text-gray-600">
            Chưa có tài khoản?{' '}
            <Link to="/register" className="font-medium text-brand-700 hover:underline">
              Đăng ký
            </Link>
          </p>
        </form>
      </div>
    </div>
  )
}
