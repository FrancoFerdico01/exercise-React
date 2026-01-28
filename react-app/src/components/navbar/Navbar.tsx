import { createContext, useEffect, useState } from "react";
import "./navbar.css";
import { Link, Outlet } from "react-router-dom";
import type { User } from "../../utils/types";
import { useNavigate } from "react-router-dom";

// eslint-disable-next-line react-refresh/only-export-components
export const modal = createContext<{
  modal: boolean;
  setModal: React.Dispatch<React.SetStateAction<boolean>>;
} | null>(null);
// eslint-disable-next-line react-refresh/only-export-components
export const modalType = createContext<{
  modalType: "login" | "signup";
  setModalType: React.Dispatch<React.SetStateAction<"login" | "signup">>;
} | null>(null);

// eslint-disable-next-line react-refresh/only-export-components
export const UserContext = createContext<{
  user: User | null;
  setUser: React.Dispatch<React.SetStateAction<User | null>>;
} | null>(null);

const Navbar = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalTypeState, setModalTypeState] = useState<"login" | "signup">(
    "login",
  );
  const [user, setUser] = useState<User | null>(null);

  const navigate = useNavigate();
  function handleModalClick(e: React.MouseEvent<HTMLButtonElement>) {
    const token = localStorage.getItem("accessToken");

    if (token) {
      navigate("/userpage");
    } else {
      setIsModalOpen(true);
      setModalTypeState(e.currentTarget.name as "login" | "signup");
    }
  }

  useEffect(() => {
    async function restoreUser() {
      const token = localStorage.getItem("accessToken");
      if (!token) return;

      try {
        const res = await fetch("https://dummyjson.com/auth/me", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!res.ok) throw new Error("Token non valido");

        const data = await res.json();
        setUser(data);
      } catch {
        localStorage.removeItem("accessToken");
        setUser(null);
      }
    }

    restoreUser();
  }, []);

  return (
    <UserContext.Provider value={{ user, setUser }}>
      <modal.Provider value={{ modal: isModalOpen, setModal: setIsModalOpen }}>
        <modalType.Provider
          value={{ modalType: modalTypeState, setModalType: setModalTypeState }}
        >
          <>
            <div className="Navbar">
              <h1 className="navbar-logo">TestBook</h1>
              {user ? (
                <div className="navbar-user">
                  <h4 className="navbar-user-greet">{user.firstName}!</h4>
                  <Link to="/userpage">
                    <img src={user.image} alt={user.username} width={40} />
                  </Link>
                </div>
              ) : (
                <div className="navbar-btn-area">
                  <button
                    className="navbar-btn"
                    onClick={handleModalClick}
                    name="login"
                  >
                    Login
                  </button>
                  <button
                    className="navbar-btn"
                    onClick={handleModalClick}
                    name="signup"
                  >
                    Sign Up
                  </button>
                </div>
              )}
            </div>
            <Outlet context={{ setUser }} />
          </>
        </modalType.Provider>
      </modal.Provider>
    </UserContext.Provider>
  );
};

export default Navbar;
