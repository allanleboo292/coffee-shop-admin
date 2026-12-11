import { NavLink, useNavigate } from "react-router";
import { useAuth } from "../AuthContext";
export default function NavBar() {
  const { isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    navigate("/");
    logout();
  }

  return (
    <nav>
      <NavLink to="/">Home</NavLink>
      <NavLink to="/shop">Shop</NavLink>
      <NavLink to="/admin">Admin Portal</NavLink>
      {isAdmin && <button onClick={handleLogout}>Log out</button>}
    </nav>
  );
}