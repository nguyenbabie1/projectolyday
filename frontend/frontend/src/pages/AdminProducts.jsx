import { useEffect, useMemo, useRef, useState } from 'react'
import { Edit3, Trash2, ImageIcon, Upload, X } from 'lucide-react'
import { api } from '../services/api'
import { PageHeader, Toolbar, EmptyState, Pagination, Modal, Badge, AddButton, SelectField } from '../app/adminCommon'

const fmt = (n) => Number(n || 0).toLocaleString('vi-VN') + ' đ'

const blank = { name: '', basePrice: '', imageUrl: '', categoryId: '', status: 'ACTIVE' }

const resolveImageUrl = (url) => {
  if (!url) return ''
  if (url.startsWith('http://') || url.startsWith('https://')) return url
  if (url.startsWith('data:')) return url
  if (url.startsWith('/uploads/')) return url
  return url
}

export default function AdminProducts() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(0)
  const [size] = useState(10)
  const [total, setTotal] = useState(0)
  const [categories, setCategories] = useState([])

  const [open, setOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [uploading, setUploading] = useState(false)
  const [uploadError, setUploadError] = useState(null)
  const fileInputRef = useRef(null)

  const load = async () => {
    setLoading(true)
    try {
      const { data } = await api.get('/admin/products', { params: { keyword: search, page, size } })
      setItems(data?.content || [])
      setTotal(data?.totalElements || 0)
    } catch { setItems([]); setTotal(0) }
    finally { setLoading(false) }
  }
  useEffect(() => { load() }, [page, size])
  useEffect(() => { api.get('/categories').then((r) => setCategories(r.data || [])).catch(() => {}) }, [])

  const totalPages = useMemo(() => Math.max(1, Math.ceil(total / size)), [total, size])

  const filtered = useMemo(() => {
    if (!search) return items
    const k = search.toLowerCase()
    return items.filter((i) => i.name?.toLowerCase().includes(k))
  }, [items, search])

  const onCreate = () => { setEditing({ ...blank }); setOpen(true); setUploadError(null) }
  const onEdit = (row) => {
    setEditing({
      id: row.id,
      name: row.name || '',
      basePrice: row.basePrice || '',
      imageUrl: row.imageUrl || '',
      categoryId: row.category?.id ?? '',
      status: row.status || 'ACTIVE',
    })
    setUploadError(null)
    setOpen(true)
  }
  const onDelete = async (id) => {
    if (!confirm('Xóa sản phẩm này?')) return
    await api.delete(`/admin/products/${id}`).catch(() => {})
    load()
  }

  const onPickFile = () => {
    fileInputRef.current?.click()
  }

  const onFileChange = async (e) => {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return
    setUploadError(null)
    if (!file.type.startsWith('image/')) {
      setUploadError('Vui lòng chọn file ảnh (png, jpg, jpeg, webp, gif)')
      return
    }
    if (file.size > 5 * 1024 * 1024) {
      setUploadError('File vượt quá 5MB')
      return
    }
    setUploading(true)
    try {
      const formData = new FormData()
      formData.append('file', file)
      const { data } = await api.post('/uploads', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })
      setEditing((prev) => ({ ...prev, imageUrl: data.url }))
    } catch (err) {
      setUploadError(err.response?.data?.message || err.message || 'Upload thất bại')
    } finally {
      setUploading(false)
    }
  }

  const removeImage = () => {
    setEditing((prev) => ({ ...prev, imageUrl: '' }))
    setUploadError(null)
  }

  const submit = async (e) => {
    e.preventDefault()
    const payload = {
      ...editing,
      basePrice: Number(editing.basePrice) || 0,
      categoryId: Number(editing.categoryId) || null,
    }
    try {
      if (editing.id) await api.put(`/admin/products/${editing.id}`, payload)
      else await api.post('/admin/products', payload)
    } catch (err) { alert(err.response?.data?.message || err.message) }
    setOpen(false); load()
  }

  return (
    <div className="p-6">
      <PageHeader
        title="Sản phẩm"
        subtitle={`${total} sản phẩm trong hệ thống`}
        action={<AddButton onClick={onCreate} />}
      />
      <Toolbar search={search} onSearch={(v) => { setSearch(v); setPage(0); setTimeout(load, 200) }} />

      {loading ? (
        <div className="card p-12 text-center text-gray-500">Đang tải…</div>
      ) : filtered.length === 0 ? (
        <EmptyState title="Chưa có sản phẩm" hint="Bấm Thêm để tạo sản phẩm đầu tiên." />
      ) : (
        <div className="card overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-brand-50 text-left text-xs uppercase tracking-wider text-brand-700">
              <tr>
                <th className="px-4 py-3">Tên</th>
                <th className="px-4 py-3">Danh mục</th>
                <th className="px-4 py-3">Giá</th>
                <th className="px-4 py-3">Ảnh</th>
                <th className="px-4 py-3">Trạng thái</th>
                <th className="px-4 py-3 text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-100">
              {filtered.map((p) => (
                <tr key={p.id} className="hover:bg-brand-50/50">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="h-9 w-9 shrink-0 overflow-hidden rounded-lg bg-brand-100">
                        {p.imageUrl ? (
                          <img src={resolveImageUrl(p.imageUrl)} className="h-full w-full object-cover" alt="" />
                        ) : (
                          <div className="grid h-full w-full place-items-center text-brand-300"><ImageIcon size={16} /></div>
                        )}
                      </div>
                      <div>
                        <p className="font-medium">{p.name}</p>
                        <p className="text-xs text-gray-500">#{p.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-gray-600">{p.category?.name || '—'}</td>
                  <td className="px-4 py-3 font-semibold">{fmt(p.basePrice)}</td>
                  <td className="px-4 py-3 text-gray-500">
                    {p.imageUrl ? (
                      <a href={p.imageUrl} target="_blank" rel="noreferrer" className="hover:text-brand-700">Xem</a>
                    ) : '—'}
                  </td>
                  <td className="px-4 py-3">
                    <Badge tone={p.status === 'ACTIVE' ? 'green' : 'gray'}>{p.status}</Badge>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button onClick={() => onEdit(p)} className="btn btn-ghost"><Edit3 size={14} /></button>
                    <button onClick={() => onDelete(p.id)} className="btn btn-ghost text-red-600"><Trash2 size={14} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Pagination page={page} totalPages={totalPages} onPage={setPage} />

      <Modal open={open} onClose={() => setOpen(false)} title={editing?.id ? 'Sửa sản phẩm' : 'Thêm sản phẩm'}>
        {editing && (
          <form onSubmit={submit} className="space-y-3">
            <label className="space-y-1"><span className="label">Tên <span className="text-red-500">*</span></span>
              <input className="input" required value={editing.name} onChange={(e) => setEditing({ ...editing, name: e.target.value })} />
            </label>
            <div className="grid grid-cols-2 gap-3">
              <label className="space-y-1"><span className="label">Giá (VNĐ) <span className="text-red-500">*</span></span>
                <input type="number" className="input" min="0" value={editing.basePrice} onChange={(e) => setEditing({ ...editing, basePrice: e.target.value })} />
              </label>
              <SelectField label="Danh mục" value={editing.categoryId} onChange={(v) => setEditing({ ...editing, categoryId: v })}>
                <option value="">— Chọn —</option>
                {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
              </SelectField>
            </div>

            <div className="space-y-1">
              <span className="label">Hình ảnh</span>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/png,image/jpeg,image/jpg,image/webp,image/gif"
                className="hidden"
                onChange={onFileChange}
              />
              <div className="flex items-center gap-3">
                <div className="h-20 w-20 shrink-0 overflow-hidden rounded-lg border border-dashed border-brand-300 bg-brand-50">
                  {editing.imageUrl ? (
                    <img src={resolveImageUrl(editing.imageUrl)} alt="" className="h-full w-full object-cover" />
                  ) : (
                    <div className="grid h-full w-full place-items-center text-brand-300">
                      <ImageIcon size={20} />
                    </div>
                  )}
                </div>
                <div className="flex-1 space-y-2">
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={onPickFile}
                      disabled={uploading}
                      className="btn btn-outline"
                    >
                      <Upload size={14} />
                      {uploading ? 'Đang tải lên…' : editing.imageUrl ? 'Đổi ảnh' : 'Chọn ảnh'}
                    </button>
                    {editing.imageUrl && (
                      <button type="button" onClick={removeImage} className="btn btn-outline text-red-600">
                        <X size={14} /> Xóa ảnh
                      </button>
                    )}
                  </div>
                  <p className="text-xs text-gray-500">PNG, JPG, WEBP, GIF. Tối đa 5MB.</p>
                  {editing.imageUrl && (
                    <p className="break-all text-xs text-gray-500">Đã lưu: {editing.imageUrl}</p>
                  )}
                </div>
              </div>
              {uploadError && (
                <p className="text-xs text-red-600">{uploadError}</p>
              )}
            </div>

            <label className="space-y-1"><span className="label">Trạng thái</span>
              <select className="input" value={editing.status} onChange={(e) => setEditing({ ...editing, status: e.target.value })}>
                <option value="ACTIVE">Hoạt động</option>
                <option value="INACTIVE">Ẩn</option>
              </select>
            </label>
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setOpen(false)} className="btn btn-outline">Hủy</button>
              <button className="btn btn-primary">Lưu</button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  )
}
