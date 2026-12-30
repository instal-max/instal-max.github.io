import React, { useRef } from "react";
import { company, navLinks } from "../company";
import "./Navbar.css";

const Navbar: React.FC = () => {
  const menuRef = useRef<HTMLDialogElement>(null);
  const closeMenu = () => menuRef.current?.close();

  return (
    <header className="navbar">
      <a className="nav-logo" href="#home" translate="no">
        {company.name}.
      </a>
      <nav className="nav-links" aria-label="Główna nawigacja">
        {navLinks.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
        <a className="btn btn-primary" href={company.phoneHref}>
          {company.phone}
        </a>
      </nav>
      <button
        type="button"
        className="menu-button menu-open"
        aria-label="Otwórz menu"
        aria-haspopup="dialog"
        onClick={() => menuRef.current?.showModal()}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4 8h16M4 16h16" />
        </svg>
      </button>

      <dialog ref={menuRef} className="menu" aria-label="Menu">
        <button
          type="button"
          className="menu-button"
          aria-label="Zamknij menu"
          onClick={closeMenu}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
        <nav className="menu-links" aria-label="Menu">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} onClick={closeMenu}>
              {link.label}
            </a>
          ))}
        </nav>
        <div className="menu-contact">
          <a href={company.phoneHref}>{company.phone}</a>
          <a href={`mailto:${company.email}`}>{company.email}</a>
        </div>
      </dialog>
    </header>
  );
};

export default Navbar;
