import React from "react";
import radiatorFitting from "../images/radiator-fitting.webp";
import "./Features.css";

const features = [
  {
    title: "Serwis awaryjny",
    description: "Naprawy awaryjne, gdy najbardziej ich potrzebujesz",
  },
  {
    title: "Doświadczony technik",
    description: "Specjalista od systemów grzewczych",
  },
  {
    title: "Konkurencyjne ceny",
    description:
      "Uczciwe, przejrzyste ceny na usługi grzewcze bez ukrytych opłat",
  },
  {
    title: "Gwarancja satysfakcji",
    description: "100% gwarancja satysfakcji na prace",
  },
];

const Features: React.FC = () => {
  return (
    <section className="features">
      <img src={radiatorFitting} alt="" loading="lazy" />
      <div className="features-content">
        <h2 className="reveal">Zaufany serwis.</h2>
        <p className="reveal">
          Jakość pracy, niezawodny serwis, konkurencyjne ceny.
        </p>
        <div className="features-grid">
          {features.map((feature) => (
            <details key={feature.title} className="feature">
              <summary>
                <h3>{feature.title}</h3>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </summary>
              <p>{feature.description}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
