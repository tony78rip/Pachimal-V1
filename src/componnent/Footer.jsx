
import "../styles/footer.css";

// du au routeur faire un boutton js
export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo(0, 0);
  };

  return (
    <footer>
      <hr />
      <button onClick={scrollToTop}>revenir en haut de la page</button>
      <p className="copyright">&copy; 2026 pachimal. Tous droits réservés. Tony Ripaud</p>
    </footer>
  );
}