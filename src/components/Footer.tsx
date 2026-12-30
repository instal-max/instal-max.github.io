import React from "react";
import { company, navLinks } from "../company";
import "./Footer.css";

const services = [
  "Centralne ogrzewanie",
  "Naprawa sterowników",
  "Wymiana pieca",
  "Serwis grzewczy",
];

const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <p className="footer-wordmark" translate="no">
        {company.name}
      </p>
      <div className="footer-content">
        <p className="footer-about">
          Twój zaufany partner w zakresie centralnego ogrzewania, naprawy
          sterowników i wymiany pieca. Jakość pracy, niezawodny serwis,
          konkurencyjne ceny.
        </p>
        <div>
          <h3>Usługi</h3>
          <ul>
            {services.map((service) => (
              <li key={service}>
                <a href="#services">{service}</a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3>Firma</h3>
          <ul>
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <p>
          &copy; {new Date().getFullYear()} {company.name}. Wszelkie prawa
          zastrzeżone.
        </p>
        <p>{company.address.join(", ")}</p>
      </div>
    </footer>
  );
};

export default Footer;
