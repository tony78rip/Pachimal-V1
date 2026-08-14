import pachimalLoader from "../assets/pachimal_loader.gif";
import "../styles/loader.css";

function Loader() {
  return (
    <div className="loader-container">
      <img src={pachimalLoader} className="loader" />
    </div>
  );
}

export default Loader;