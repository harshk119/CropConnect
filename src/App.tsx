import { useEffect } from "react";
import { Routes, Route, BrowserRouter as Router } from "react-router-dom";
import { useAppDispatch } from "./store/hooks";
import { checkSession } from "./store/slice/authSlice";
import Home from "./pages/home";
import Dashboard from "./pages/farmer/dashboard";
import Profile from "./pages/profile";
import Layout from "./layout/app-layout";
import Login from "./pages/auth/login";
import Signup from "./pages/auth/signup";
import FarmerLayout from "./layout/farmer-layout";
import Product from "./pages/farmer/product";
import Cart from "./pages/cart";
import Orders from "./pages/orders";
import FarmerOrders from "./pages/farmer/orders";
import ProtectedRoute from "./components/auth/ProtectedRoute";
import PublicRoute from "./components/auth/PublicRoute";
import TermsAndConditions from "./pages/terms";
import ProductDetail from "./pages/product-detail";
import FarmerPublicProfile from "./pages/farmer-public-profile";


function App() {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(checkSession());
  }, [dispatch]);

  return (
    <Router>

      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/product/:slug" element={<ProductDetail />} />
          <Route path="/farmer-profile/:id" element={<FarmerPublicProfile />} />
          <Route path="/terms" element={<TermsAndConditions />} />
          <Route element={<ProtectedRoute />}>
             <Route path="/cart" element={<Cart />} />
             <Route path="/orders" element={<Orders />} />
             <Route path="/profile" element={<Profile />} />
          </Route>
        </Route>

        {/* Protected Routes */}
        <Route element={<ProtectedRoute allowedRoles={['farmer']} />}>
          <Route path="/farmer" element={<FarmerLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="product" element={<Product />} />
            <Route path="orders" element={<FarmerOrders />} />
          </Route>
        </Route>

        {/* Public Routes (only unauthenticated users) */}
        <Route element={<PublicRoute />}>
          <Route path='/login' element={<Login />} />
          <Route path='/signup' element={<Signup />} />
        </Route>
      </Routes>
    </Router>
  )
}

export default App