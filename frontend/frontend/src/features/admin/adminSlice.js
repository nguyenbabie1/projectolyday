import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  dashboard: null,
  loading: false,
  error: null,
}

const adminSlice = createSlice({
  name: 'admin',
  initialState,
  reducers: {
    setDashboard(state, action) {
      state.dashboard = action.payload
    }
  },
})

export const { setDashboard } = adminSlice.actions
export default adminSlice.reducer
