import "./App.css";
import Modal from "./components/modal/Modal";
import LogPage from "./components/logpage/LogPage";
import { useContext, useEffect} from "react";
// import type { User } from "./utils/types";
import {
  modal as ModalContext,
  modalType as ModalTypeContext,
  UserContext
} from "./components/navbar/Navbar";
import { useNavigate } from "react-router-dom";

function App() {
  // const [user, setUser] = useState<User | null>(null);
  const context =  useContext(UserContext);
  if (!context) throw new Error("UserContext missing");
  const { setUser } = context;    
  const modal = useContext(ModalContext);
  const modalType = useContext(ModalTypeContext);

  const navigate = useNavigate();

   useEffect(() => {
    const timer = setTimeout(() => {
      console.log("⏱️ Sessione scaduta (30s)");
      localStorage.removeItem("accessToken");
      setUser(null);
      navigate("/");
    }, 30000);

    return () => clearTimeout(timer);
  }, [navigate, setUser]);

  return (
    <>
      {modal?.modal && (
        <Modal
          title={modalType?.modalType === "login" ? "Login" : "Registrati"}
          label_email={
            modalType?.modalType === "login" ? "Inserisci Email" : "Crea Email"
          }
          label_password={
            modalType?.modalType === "login"
              ? "Inserisci Password"
              : "Crea Password"
          }
          setModal={modal?.setModal}
          modalType={modalType?.modalType ?? "login"}
        />
      )}
      <LogPage />
    </>
  );
}

export default App;
