import { Link } from "react-router-dom";
import "../styles/header.css";

function Header() {
  return (
    <header>
      <Link to="/">
        <h1>pachimal</h1>
      </Link>
      
      <p className="devise">Ce n'est pas si mal d'oublier, Pachimal à une mémoire d'éléphant.</p>

      <nav className="navbar">
        <Link to="/tasks"><button>Taches</button></Link>
        <Link to="/planning"><button>Agenda</button></Link>
        <Link to="/folders"><button>Dossiers</button></Link>
        <Link to="/trash"><button>Corbeille</button></Link>
      </nav>
    </header>
  );
}

export default Header;