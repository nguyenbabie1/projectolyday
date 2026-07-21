import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  items: [],
}

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItem(state, action) {
      const lineId = `${action.payload.productId}-${action.payload.sizeId || 'def'}`
      const existing = state.items.find(item => item.lineId === lineId)
      if (existing) {
        existing.quantity += action.payload.quantity
      } else {
        state.items.push({ ...action.payload, lineId })
      }
    },
    removeItem(state, action) {
      state.items = state.items.filter(item => item.lineId !== action.payload)
    },
    updateQuantity(state, action) {
      const item = state.items.find(item => item.lineId === action.payload.lineId)
      if (item) item.quantity = action.payload.quantity
    },
    clearCart(state) {
      state.items = []
    },
  },
})

export const { addItem, removeItem, updateQuantity, clearCart } = cartSlice.actions
export default cartSlice.reducer
