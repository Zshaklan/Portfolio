import {
  FaHome,
  FaUser,
  FaCertificate,
  FaProjectDiagram,
  FaEnvelope,
} from "react-icons/fa";
import classes from "./Navbar.module.css";

const navLinks = [
  { name: "Home", id: "home", icon: <FaHome /> },
  { name: "About", id: "about", icon: <FaUser /> },
  { name: "Certificates", id: "certificate", icon: <FaCertificate /> },
  { name: "Projects", id: "projects", icon: <FaProjectDiagram /> },
  { name: "Contact", id: "contact", icon: <FaEnvelope /> },
];

const Navbar = () => {
  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <nav className={classes.header}>
        <div className={classes.logo}>ZEEVESH.</div>

        {/* Desktop Menu  */}
        <ul className={classes.desktopMenu}>
          {navLinks.map((link) => (
            <li key={link.id} onClick={() => scrollToSection(link.id)}>
              {link.name}
            </li>
          ))}
        </ul>
      </nav>

      {/* Mobile Bottom Nav (always visible) */}
      <div className={classes.sidebar}>
        <ul>
          {navLinks.map((link) => (
            <li key={link.id} onClick={() => scrollToSection(link.id)}>
              {link.icon}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};

export default Navbar;
