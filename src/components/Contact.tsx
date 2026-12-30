import React from "react";
import { company } from "../company";
import pipes from "../images/contact.webp";
import "./Contact.css";

const Contact: React.FC = () => {
  return (
    <section id="contact" className="contact">
      <img src={pipes} alt="" loading="lazy" />
      <div className="contact-content">
        <h2 className="reveal">Skontaktuj się z nami</h2>
        <div className="contact-buttons reveal">
          <a className="btn btn-primary" href={company.phoneHref}>
            {company.phone}
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
