import { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";
import "./index.css";

function Navbar() {
  const { logout } = useContext(AuthContext);

  return (
    <div className="navbar">
      <h2>Secure Notes</h2>
      <div>
        <button onClick={logout}>Logout</button>
      </div>
    </div>
  );
}

export default Navbar;