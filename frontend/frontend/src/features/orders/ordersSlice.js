import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { api } from '../../services/api'

export const createOrder = createAsyncThunk('orders/createOrder', async (payload, { rejectWithValue }) => {
  try {
    const { data } = await api.post('/orders', payload)
    return data
  } catch (err) {
    return rejectWithValue(err.response?.data || err.message)
  }
})

const ordersSlice = createSlice({
  name: 'orders',
  initialState: { current: null, loading: false, error: null },
  reducers: {
    clearOrder(state) {
      state.current = null
      state.error = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(createOrder.pending, (state) => { state.loading = true })
      .addCase(createOrder.fulfilled, (state, action) => { state.current = action.payload; state.loading = false })
      .addCase(createOrder.rejected, (state, action) => { state.loading = false; state.error = action.payload })
  },
})

export const { clearOrder } = ordersSlice.actions
export default ordersSlice.reducer
