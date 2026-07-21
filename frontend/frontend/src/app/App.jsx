import { Routes, Route } from 'react-router-dom'
import Layout from './Layout'
import PosLayout, { PosSalePage } from './PosLayout'
import AdminLayout from './AdminLayout'

import Home from '../pages/Home'
import Menu from '../pages/Menu'
import ProductDetail from '../pages/ProductDetail'
import Login from '../pages/Login'
import Register from '../pages/Register'
import Cart from '../pages/Cart'
import Checkout from '../pages/Checkout'
import CustomerOrders from '../pages/CustomerOrders'
import CustomerProfile from '../pages/CustomerProfile'

import Pos from '../pages/Pos'
import PosOrders from '../pages/PosOrders'

import AdminDashboard from '../pages/AdminDashboard'
import AdminProducts from '../pages/AdminProducts'
import AdminCategories from '../pages/AdminCategories'
import AdminSizes from '../pages/AdminSizes'
import AdminToppings from '../pages/AdminToppings'
import AdminCustomers from '../pages/AdminCustomers'
import AdminStaff from '../pages/AdminStaff'
import AdminInventory from '../pages/AdminInventory'
import AdminPromotions from '../pages/AdminPromotions'
import AdminReports from '../pages/AdminReports'

export default function App() {
  return (
    <Routes>
      {/* Customer */}
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/products/:id" element={<ProductDetail />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/orders" element={<CustomerOrders />} />
        <Route path="/profile" element={<CustomerProfile />} />
      </Route>

      {/* POS */}
      <Route element={<PosLayout />}>
        <Route path="/pos" element={<PosSalePage />} />
        <Route path="/pos/orders" element={<PosOrders />} />
      </Route>

      {/* Admin */}
      <Route element={<AdminLayout />}>
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/products" element={<AdminProducts />} />
        <Route path="/admin/categories" element={<AdminCategories />} />
        <Route path="/admin/sizes" element={<AdminSizes />} />
        <Route path="/admin/toppings" element={<AdminToppings />} />
        <Route path="/admin/customers" element={<AdminCustomers />} />
        <Route path="/admin/staff" element={<AdminStaff />} />
        <Route path="/admin/inventory" element={<AdminInventory />} />
        <Route path="/admin/promotions" element={<AdminPromotions />} />
        <Route path="/admin/reports" element={<AdminReports />} />
      </Route>
    </Routes>
  )
}
