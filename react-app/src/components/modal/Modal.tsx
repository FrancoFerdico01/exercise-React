import "./modal.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Modal = ({
  title,
  label_email,
  label_password,
  setModal,
  modalType,
}: {
  title: string;
  label_email: string;
  label_password: string;
  modalType: "login" | "signup";
  setModal: React.Dispatch<React.SetStateAction<boolean>>;
}) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  // const [loggedIn, setLoggedIn] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function closeModal() {
    setModal(false);
  }

  const navigate = useNavigate();
  async function handleLogin() {
    try {
      const res = await fetch("https://dummyjson.com/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username,
          password,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Login fallito");
      }

      localStorage.setItem("accessToken", data.accessToken);
      closeModal();
      navigate("/userpage");
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (err: any) {
      console.error("AUTH ERROR ❌", err);
      setError(err.message);
    }
  }

  return (
    <div onClick={closeModal} className="Modal">
      <div onClick={(e) => e.stopPropagation()} className="modal-container">
        <h2 className="modal-title">{title}</h2>

        <div className="modal-input-area">
          {modalType === "signup" && (
            <>
              <label className="modal-label">Name</label>
              <input className="modal-input" type="text" />

              <label className="modal-label">Surname</label>
              <input className="modal-input" type="text" />

              <label className="modal-label">Age</label>
              <input className="modal-input" type="number" min={0} />
            </>
          )}

          <label className="modal-label">{label_email}</label>
          <input
            className="modal-input"
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <label className="modal-label">{label_password}</label>
          <input
            className="modal-input"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {error && <p style={{ color: "red" }}>{error}</p>}
        </div>

        <div className="modal-button-area">
          <button className="modal-btn-exit" onClick={closeModal}>
            Esci
          </button>

          {modalType === "login" && (
            <button className="modal-button-login" onClick={handleLogin}>
              Login
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Modal;
