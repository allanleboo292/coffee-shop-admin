import { Navigate, Route, Routes } from "react-router";
import Home from "./pages/Home";
import { NavLink } from "react-router";
import Shop from "./pages/Shop"
import ProductDetail from "./pages/ProductDetail";

function App() {
  return (
    <>
      <nav>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/shop">Shop</NavLink>
        <NavLink to="/admin">Admin Portal</NavLink>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="*" element={<main>Page not found.</main>} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/shop/:id" element={<ProductDetail />} />
        <Route path="/admin" element={<AdminPortal />} />
      </Routes>
    </>
  );
}
export default App;