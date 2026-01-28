import logpage from "../../assets/logpage.jpg";
import "./logpage.css";

const LogPage = () => {


  return (
    <div className="LogPage">
      <h1>TestBook il Social del momento!</h1>
      <div className="logPage-container">
        <img className="logpage-img" src={logpage} alt="Log Page" title="TestBook"/>
        <strong>
          <p>Iscrivi a TestBook per rimanere aggiornato!</p>
        </strong>
      </div>
    </div>
  );
};

export default LogPage;
