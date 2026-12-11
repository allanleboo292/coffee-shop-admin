import {Navigate, Route, Routes} from "react-router-dom";
import Home from "./pages/Home";
import { NavLink } from "react-router";

function App() {
  return (
    <>
    <nav>
      <NavLink to = "/">Home</NavLink>
      <NavLink to = "/shop">Shop</NavLink>
      <NavLink to = "/admin">Admin Portal</NavLink>
    </nav>
    <Routes>
      <Route path = "/" element = {<Home />} />
      <Route path = "*" element = {<main>Page not found.</main>} />
    </Routes>
    </>
  );
}
export default App;