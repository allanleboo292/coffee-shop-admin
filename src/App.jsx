import { Route, Routes } from "react-router";
import { AuthProvider } from "./AuthContext";
import { ProductsProvider } from "./ProductsContext";
import NavBar from "./components/NavBar";
import RequireAuth from "./components/RequireAuth";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import ProductDetail from "./pages/ProductDetail";
import Login from "./pages/Login";
import AdminPortal from "./pages/AdminPortal";
import EditProduct from "./pages/EditProduct";

export default function App() {
  return (
    <AuthProvider>
      <ProductsProvider>
        <NavBar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/shop/:id" element={<ProductDetail />} />
          <Route path="/login" element={<Login />} />
          <Route path="/admin" element={<RequireAuth><AdminPortal /></RequireAuth>} />
          <Route path="/admin/edit/:id" element={<RequireAuth><EditProduct /></RequireAuth>} />
          <Route path="*" element={<main>Page not found.</main>} />
        </Routes>
      </ProductsProvider>
    </AuthProvider>
  );
}