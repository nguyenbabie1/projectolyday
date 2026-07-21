import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { UserCircle2, Phone, Mail, ShieldCheck, Edit3, X, Save, Lock, AlertCircle, Check } from 'lucide-react'
import { api } from '../services/api'
import { setCredentials } from '../features/auth/authSlice'

const fmtDate = (s) => (s ? new Date(s).toLocaleDateString('vi-VN') : '—')

export default function CustomerProfile() {
  const dispatch = useDispatch()
  const { user, token } = useSelector((s) => s.auth)
  const [editing, setEditing] = useState(false)
  const [profile, setProfile] = useState(null)
  const [form, setForm] = useState({ fullName: '', email: '', phone: '' })
  const [errors, setErrors] = useState({})
  const [saving, setSaving] = useState(false)
  const [toast, setToast] = useState(null)
  const [pwdOpen, setPwdOpen] = useState(false)
  const [pwdForm, setPwdForm] = useState({ oldPassword: '', newPassword: '', confirm: '' })
  const [pwdErrors, setPwdErrors] = useState({})
  const [pwdSaving, setPwdSaving] = useState(false)

  useEffect(() => {
    if (!token) return
    api.get('/users/me')
      .then((r) => {
        setProfile(r.data)
        setForm({ fullName: r.data.fullName || '', email: r.data.email || '', phone: r.data.phone || '' })
      })
      .catch(() => setProfile(user))
  }, [token])

  if (!token) {
    return (
      <div className="card mx-auto max-w-md p-6 text-center">
        <p className="font-semibold">Vui lòng đăng nhập.</p>
        <Link to="/login" className="btn btn-primary mt-3 w-full">Đăng nhập</Link>
      </div>
    )
  }

  const data = profile || user
  const role = data?.roleName || user?.role?.roleName || user?.role || 'CUSTOMER'

  const validate = () => {
    const errs = {}
    if (!form.fullName.trim()) errs.fullName = 'Họ tên không được để trống'
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Email không hợp lệ'
    if (form.phone && !/^(0[1-9][0-9]{8})$/.test(form.phone.trim())) errs.phone = 'Số điện thoại phải có 10 số, bắt đầu bằng 0'
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const save = async () => {
    if (!validate()) return
    setSaving(true)
    try {
      const { data: updated } = await api.put('/users/me', form)
      setProfile(updated)
      dispatch(setCredentials({ user: updated, token }))
      setEditing(false)
      setToast({ type: 'success', message: 'Cập nhật hồ sơ thành công' })
      setTimeout(() => setToast(null), 2500)
    } catch (err) {
      setToast({ type: 'error', message: err.response?.data?.message || 'Cập nhật thất bại' })
      setTimeout(() => setToast(null), 3000)
    } finally {
      setSaving(false)
    }
  }

  const validatePwd = () => {
    const errs = {}
    if (!pwdForm.oldPassword) errs.oldPassword = 'Vui lòng nhập mật khẩu cũ'
    if (!pwdForm.newPassword) errs.newPassword = 'Vui lòng nhập mật khẩu mới'
    else if (pwdForm.newPassword.length < 6) errs.newPassword = 'Mật khẩu mới phải có ít nhất 6 ký tự'
    if (!pwdForm.confirm) errs.confirm = 'Vui lòng xác nhận mật khẩu mới'
    else if (pwdForm.newPassword !== pwdForm.confirm) errs.confirm = 'Mật khẩu xác nhận không khớp'
    setPwdErrors(errs)
    return Object.keys(errs).length === 0
  }

  const changePwd = async () => {
    if (!validatePwd()) return
    setPwdSaving(true)
    try {
      await api.put('/users/me/password', { oldPassword: pwdForm.oldPassword, newPassword: pwdForm.newPassword })
      setPwdOpen(false)
      setPwdForm({ oldPassword: '', newPassword: '', confirm: '' })
      setToast({ type: 'success', message: 'Đổi mật khẩu thành công' })
      setTimeout(() => setToast(null), 2500)
    } catch (err) {
      setToast({ type: 'error', message: err.response?.data?.message || 'Đổi mật khẩu thất bại' })
      setTimeout(() => setToast(null), 3000)
    } finally {
      setPwdSaving(false)
    }
  }

  const FieldError = ({ err }) =>
    err ? <p className="mt-1 flex items-center gap-1 text-xs text-red-600"><AlertCircle size={12} /> {err}</p> : null

  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <h1 className="text-2xl font-bold text-brand-800">Hồ sơ cá nhân</h1>

      {toast && (
        <div className={`card p-3 text-sm ${toast.type === 'success' ? 'border-emerald-200 bg-emerald-50 text-emerald-700' : 'border-red-200 bg-red-50 text-red-700'}`}>
          {toast.type === 'success' ? <Check size={14} className="-mt-1 mr-1 inline" /> : <AlertCircle size={14} className="-mt-1 mr-1 inline" />}
          {toast.message}
        </div>
      )}

      <div className="card p-6">
        <div className="flex items-center gap-4">
          <div className="grid h-16 w-16 place-items-center rounded-full bg-brand-100 text-brand-700">
            <UserCircle2 size={32} />
          </div>
          <div className="flex-1">
            <p className="text-lg font-semibold">{data?.fullName || data?.username}</p>
            <p className="text-sm text-gray-500">{data?.email || '—'}</p>
          </div>
          {!editing ? (
            <div className="flex gap-2">
              <button onClick={() => setPwdOpen(true)} className="btn btn-outline">
                <Lock size={14} /> Đổi mật khẩu
              </button>
              <button onClick={() => setEditing(true)} className="btn btn-primary">
                <Edit3 size={14} /> Sửa
              </button>
            </div>
          ) : (
            <div className="flex gap-2">
              <button onClick={() => { setEditing(false); setErrors({}) }} className="btn btn-outline">
                <X size={14} /> Hủy
              </button>
              <button onClick={save} disabled={saving} className="btn btn-primary">
                <Save size={14} /> {saving ? 'Đang lưu…' : 'Lưu'}
              </button>
            </div>
          )}
        </div>

        {editing ? (
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <label className="space-y-1">
              <span className="label">Họ tên <span className="text-red-500">*</span></span>
              <input className={`input ${errors.fullName ? 'border-red-400' : ''}`} value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} />
              <FieldError err={errors.fullName} />
            </label>
            <label className="space-y-1">
              <span className="label">Email</span>
              <input className={`input ${errors.email ? 'border-red-400' : ''}`} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
              <FieldError err={errors.email} />
            </label>
            <label className="space-y-1 sm:col-span-2">
              <span className="label">Số điện thoại</span>
              <input className={`input ${errors.phone ? 'border-red-400' : ''}`} value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
              <FieldError err={errors.phone} />
            </label>
          </div>
        ) : (
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <Item icon={UserCircle2} label="Họ tên" value={data?.fullName || data?.username} />
            <Item icon={ShieldCheck} label="Vai trò" value={role} />
            <Item icon={Phone} label="Số điện thoại" value={data?.phone || '—'} />
            <Item icon={Mail} label="Email" value={data?.email || '—'} />
            <Item icon={UserCircle2} label="Ngày tạo" value={fmtDate(data?.createdAt)} />
            <Item icon={ShieldCheck} label="Trạng thái" value={data?.status || 'ACTIVE'} />
          </div>
        )}
      </div>

      {/* Change password modal */}
      {pwdOpen && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4">
          <div className="card w-full max-w-md space-y-4 p-6">
            <div className="flex items-center gap-2">
              <Lock className="text-brand-700" size={20} />
              <h3 className="text-lg font-semibold">Đổi mật khẩu</h3>
            </div>
            <div className="space-y-3">
              <label className="space-y-1 block">
                <span className="label">Mật khẩu cũ <span className="text-red-500">*</span></span>
                <input type="password" className={`input ${pwdErrors.oldPassword ? 'border-red-400' : ''}`} value={pwdForm.oldPassword} onChange={(e) => setPwdForm({ ...pwdForm, oldPassword: e.target.value })} />
                <FieldError err={pwdErrors.oldPassword} />
              </label>
              <label className="space-y-1 block">
                <span className="label">Mật khẩu mới <span className="text-red-500">*</span></span>
                <input type="password" className={`input ${pwdErrors.newPassword ? 'border-red-400' : ''}`} value={pwdForm.newPassword} onChange={(e) => setPwdForm({ ...pwdForm, newPassword: e.target.value })} />
                <FieldError err={pwdErrors.newPassword} />
              </label>
              <label className="space-y-1 block">
                <span className="label">Xác nhận mật khẩu mới <span className="text-red-500">*</span></span>
                <input type="password" className={`input ${pwdErrors.confirm ? 'border-red-400' : ''}`} value={pwdForm.confirm} onChange={(e) => setPwdForm({ ...pwdForm, confirm: e.target.value })} />
                <FieldError err={pwdErrors.confirm} />
              </label>
            </div>
            <div className="flex justify-end gap-2">
              <button onClick={() => { setPwdOpen(false); setPwdErrors({}) }} className="btn btn-outline">Hủy</button>
              <button onClick={changePwd} disabled={pwdSaving} className="btn btn-primary">
                {pwdSaving ? 'Đang đổi…' : 'Đổi mật khẩu'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function Item({ icon: Icon, label, value }) {
  return (
    <div className="flex items-start gap-3 rounded-xl bg-brand-50/40 p-3">
      <span className="mt-0.5 text-brand-700"><Icon size={16} /></span>
      <div>
        <p className="text-xs text-gray-500">{label}</p>
        <p className="font-medium">{value}</p>
      </div>
    </div>
  )
}
