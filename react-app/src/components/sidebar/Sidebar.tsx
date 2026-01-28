import "./sidebar.css";
import type { User } from "../../utils/types";
import { useNavigate } from "react-router-dom";

const Sidebar = ({
  setUser,
}: {
  setUser: React.Dispatch<React.SetStateAction<User | null>>; // <-- fix here
}) => {
 
const navigate = useNavigate();

  function handleLogout() {
    localStorage.removeItem("accessToken");
    setUser(null);
    navigate("/");
  }

  return (
    <div className="Sidebar">
      <div className="sidebar-hamb"></div>
      <h1 className="sidebar-title">Il mio profilo</h1>
      <div className="sidebar-container">
        <ul className="sidebar-list">
          <li className="sidebar-item">
            <a className="sidebar-item-link" href="/">
              Home
            </a>
          </li>
          <li className="sidebar-item">
            <a className="sidebar-item-link" href="">
              Amici
            </a>
          </li>
          <li className="sidebar-item">
            <a className="sidebar-item-link" href="/feed">
              Feed
            </a>
          </li>
          <li className="sidebar-item">
            <a className="sidebar-item-link" href="">
              Impostazioni
            </a>
          </li>
        </ul>
      </div>
      <button onClick={handleLogout} className="sidebar-btn-exit">
        Esci
      </button>
    </div>
  );
};

export default Sidebar;
