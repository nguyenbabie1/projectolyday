import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { api } from '../../services/api'

export const fetchProducts = createAsyncThunk(
  'products/fetch',
  async ({ keyword = '', categoryId = null, page = 0, size = 12 } = {}, { rejectWithValue }) => {
    try {
      const { data } = await api.get('/products', {
        params: { keyword, categoryId, page, size },
      })
      return data
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message)
    }
  }
)

export const fetchCategories = createAsyncThunk('categories/fetch', async (_, { rejectWithValue }) => {
  try {
    const { data } = await api.get('/categories')
    return data
  } catch (err) {
    return rejectWithValue(err.response?.data || err.message)
  }
})

export const fetchSizes = createAsyncThunk('sizes/fetch', async (_, { rejectWithValue }) => {
  try {
    const { data } = await api.get('/sizes')
    return data
  } catch (err) {
    return rejectWithValue(err.response?.data || err.message)
  }
})

export const fetchToppings = createAsyncThunk('toppings/fetch', async (_, { rejectWithValue }) => {
  try {
    const { data } = await api.get('/toppings')
    return data
  } catch (err) {
    return rejectWithValue(err.response?.data || err.message)
  }
})

const productsSlice = createSlice({
  name: 'products',
  initialState: {
    items: [],
    page: 0,
    size: 12,
    totalElements: 0,
    loading: false,
    error: null,
    categories: [],
    sizes: [],
    toppings: [],
  },
  reducers: {},
  extraReducers: (b) => {
    b.addCase(fetchProducts.pending, (s) => { s.loading = true; s.error = null })
      .addCase(fetchProducts.fulfilled, (s, a) => {
        s.items = a.payload.content || a.payload || []
        s.totalElements = a.payload.totalElements ?? (a.payload?.length || 0)
        s.loading = false
      })
      .addCase(fetchProducts.rejected, (s, a) => { s.loading = false; s.error = a.payload })

      .addCase(fetchCategories.fulfilled, (s, a) => { s.categories = a.payload || [] })
      .addCase(fetchSizes.fulfilled, (s, a) => { s.sizes = a.payload || [] })
      .addCase(fetchToppings.fulfilled, (s, a) => { s.toppings = a.payload || [] })
  },
})

export default productsSlice.reducer
