import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";

function Navbar() {
  return (
    <nav className="navbar">

      <div className="logo">
        Funngro
      </div>

      <ul className="nav-links">

        <li>
          <Link to="/company">Company</Link>
        </li>

        <li>
          <Link to="/teen">Teen</Link>
        </li>

        <li>
    <Link to="/about">About</Link>
</li>

<li>
    <Link to="/contact">Contact</Link>
</li>

      </ul>

      <button className="nav-btn">
        Get Started <FaArrowRight />
      </button>

    </nav>
  );
}

export default Navbar;