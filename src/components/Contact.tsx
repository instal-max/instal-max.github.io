import React from "react";
import { company } from "../company";
import "./Contact.css";

const Contact: React.FC = () => {
  return (
    <section id="contact" className="contact">
      <h2 className="reveal">Skontaktuj się z nami</h2>
      <a className="contact-phone reveal" href={company.phoneHref}>
        {company.phone}
      </a>
      <div className="contact-details">
        <div className="contact-item reveal">
          <h3>Adres</h3>
          <address>
            {company.address.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </address>
        </div>
        <div className="contact-item reveal">
          <h3>Email</h3>
          <a href={`mailto:${company.email}`}>{company.email}</a>
        </div>
        <div className="contact-item reveal">
          <h3>Godziny pracy</h3>
          <ul>
            {company.hours.map(({ days, time }) => (
              <li key={days}>
                <span>{days}</span>
                <span>{time}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Contact;
