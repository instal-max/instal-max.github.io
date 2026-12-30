import React, { useEffect, useState } from "react";
import { company, navLinks } from "../company";
import "./Footer.css";

const services = [
  "Centralne ogrzewanie",
  "Naprawa sterowników",
  "Wymiana pieca",
  "Serwis grzewczy",
];

const Footer: React.FC = () => {
  // Set in the browser, otherwise the prerendered page would keep the build year
  const [year, setYear] = useState<number>();
  useEffect(() => setYear(new Date().getFullYear()), []);

  return (
    <footer className="footer">
      <div className="footer-content">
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
          <h3>Godziny pracy</h3>
          <ul>
            {company.hours.map(({ days, time }) => (
              <li key={days}>
                {days} <br />
                <span>{time}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3>Kontakt</h3>
          <ul>
            <li>
              <a href={company.phoneHref}>{company.phone}</a>
            </li>
            <li className="footer-email">
              <a href={`mailto:${company.email}`}>{company.email}</a>
            </li>
            <li>
              <address>
                {company.address[0]} <br />
                {company.address[1]}
              </address>
            </li>
          </ul>
        </div>
      </div>
      <svg className="footer-wordmark" viewBox="0 0 1000 118" aria-hidden="true">
        <text x="-6" y="112" textLength="1008" lengthAdjust="spacingAndGlyphs">
          {company.name.toUpperCase()}.
        </text>
      </svg>
      <div className="footer-bottom">
        <p>
          &copy; {year} {company.name}. Wszelkie prawa
          zastrzeżone.
        </p>
        <p>Centralne ogrzewanie, Wieluń i okolice</p>
      </div>
    </footer>
  );
};

export default Footer;
