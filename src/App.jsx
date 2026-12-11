import { NavLink, Route, Routes } from "react-router";
import { ProductsProvider } from "./ProductsContext";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import ProductDetail from "./pages/ProductDetail";
import AdminPortal from "./pages/AdminPortal";
import EditProduct from "./pages/EditProduct";
import { AuthProvider } from "./AuthContext";
import Login from "./pages/Login";
import RequireAuth from "./components/RequireAuth";
import NavBar from "./components/NavBar";

function App() {
  return (
    <ProductsProvider>
      <nav>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/shop">Shop</NavLink>
        <NavLink to="/admin">Admin Portal</NavLink>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/shop/:id" element={<ProductDetail />} />
        <Route path="/admin" element={<AdminPortal />} />
        <Route path="/admin/edit/:id" element={<EditProduct />} />
        <Route path="*" element={<main>Page not found.</main>} />
        <Route path="/login" element={<Login />} />
        <Route path="/admin" element={<RequireAuth><AdminPortal /></RequireAuth>} />
        <Route path="/admin/edit/:id" element={<RequireAuth><EditProduct /></RequireAuth>} />
      </Routes>
    </ProductsProvider>
  );
}
export default App;