import React from "react";
import boiler from "../images/boiler.webp";
import controller from "../images/controller.webp";
import manifold from "../images/manifold.webp";
import "./Services.css";

const services = [
  {
    image: manifold,
    alt: "Rozdzielacz ogrzewania podłogowego z pompą i termometrem",
    title: "Centralne Ogrzewanie Wieluń",
    description:
      "Kompletny montaż systemu centralnego ogrzewania z nowoczesnym, energooszczędnym sprzętem i profesjonalną instalacją.",
    features: [
      "Montaż kotła",
      "Systemy grzejnikowe",
      "Ogrzewanie podłogowe",
      "Konfiguracja termostatu",
    ],
  },
  {
    image: controller,
    alt: "Dłoń ustawiająca temperaturę na sterowniku",
    title: "Naprawa Sterowników Wieluń",
    description:
      "Ekspercka diagnostyka i naprawa sterowników pieców, zapewniająca optymalną wydajność i efektywność energetyczną.",
    features: [
      "Diagnostyka sterowników",
      "Naprawa płyt głównych",
      "Wymiana czujników",
      "Programowanie i kalibracja",
    ],
  },
  {
    image: boiler,
    alt: "Technik w rękawicach pracujący przy kotle grzewczym",
    title: "Wymiana Pieca C.O. Wieluń",
    description:
      "Profesjonalna wymiana pieca, montaż nowoczesnych kotłów gazowych, elektrycznych i na paliwa stałe.",
    features: [
      "Wymiana kotła gazowego",
      "Montaż pieca elektrycznego",
      "Kotły na paliwa stałe",
      "Modernizacja systemu",
    ],
  },
];

const Services: React.FC = () => {
  return (
    <section id="services" className="services">
      <div className="services-intro">
        <h2>
          Nasze <br />
          usługi
        </h2>
        <p>
          Kompleksowe rozwiązania grzewcze dla mieszkańców Wielunia i okolic
        </p>
      </div>
      <div className="services-list">
        {services.map((service, index) => (
          <article key={service.title} className="service">
            <img src={service.image} alt={service.alt} loading="lazy" />
            <div className="service-body">
              <p className="service-count">
                [ {index + 1}/{services.length} ]
              </p>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <ul>
                {service.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Services;
