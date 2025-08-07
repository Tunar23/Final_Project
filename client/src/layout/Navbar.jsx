import { Link } from "react-router-dom";
import Logo from '../assets/logo-light.png';


function Navbar() {
  return ( 
   <header>
    <nav className="container nav-menu flex items-center justify-between py-6">
      <div>
        <img src={Logo} alt="Logo" />
      </div>
      <div>
        <ul className="nav-links flex items-center">
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/cars">Cars</Link>
          </li>
          <li>
            <Link to="/book">Booking</Link>
          </li>
          <li>
            <Link to="/contact">Contact</Link>
          </li>
          <li>
            <Link to="/about">About</Link>
          </li>
        </ul>
      </div>
      <div className="btn">
        <button>
          <Link to="/sign">Sign In</Link>
        </button>
      </div>
    </nav>
   </header>
  );
}
export default Navbar;
