
import { useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    ["About", "#about"],
    ["Education", "#education"],
    ["Skills", "#skills"],
    ["Services", "#services"],
    ["Projects", "#projects"],
    ["Contact", "#contact"],
  ];

  return (
    <header className="navbar">
      <a href="#home" className="nav-brand">
        <span className="nav-logo">SF</span>
        <span>SADIYA FATIMA</span>
      </a>

      <nav className={menuOpen ? "nav-links open" : "nav-links"}>
        {links.map(([name, href]) => (
          <a key={name} href={href} onClick={() => setMenuOpen(false)}>
            {name}
          </a>
        ))}
      </nav>

      <a href="#contact" className="nav-connect">
        Let's connect <span>↗</span>
      </a>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
      >
        {menuOpen ? "✕" : "☰"}
      </button>
    </header>
  );
}

export default Navbar;
