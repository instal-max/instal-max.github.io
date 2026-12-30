import React from "react";
import "./Services.css";

interface ServiceItem {
  tone: string;
  art: React.ReactNode;
  title: string;
  description: string;
  features: string[];
}

const Services: React.FC = () => {
  const services: ServiceItem[] = [
    {
      tone: "flame",
      art: (
        <>
          <path
            className="dashed"
            d="M20 30H150a25 25 0 0 1 0 50H50a25 25 0 0 0 0 50H150a25 25 0 0 1 0 50H34"
          />
          <circle className="ring" cx="24" cy="180" r="7" />
        </>
      ),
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
      tone: "sky",
      art: (
        <>
          <path className="dashed" d="M43 157a80 80 0 1 1 114 0" />
          <circle cx="100" cy="100" r="50" />
          <path d="M100 100l26-26" />
          <circle className="ring" cx="100" cy="100" r="7" />
        </>
      ),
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
      tone: "clay",
      art: (
        <>
          <path
            className="dashed"
            d="M104 14c8 40 56 58 56 108a60 60 0 0 1-120 0c0-26 14-42 26-54 2 16 8 24 18 28-4-32 2-60 20-82z"
          />
          <path d="M102 108c4 18 24 24 24 44a26 26 0 0 1-52 0c0-18 20-26 28-44z" />
        </>
      ),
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

  return (
    <section id="services" className="services">
      <div className="panel panel-night">
        <h2>Nasze usługi</h2>
        <p>
          Kompleksowe rozwiązania grzewcze dla mieszkańców Wielunia i okolic
        </p>
      </div>
      {services.map((service) => (
        <article key={service.title} className={`panel panel-${service.tone}`}>
          <svg className="panel-art" viewBox="0 0 200 200" aria-hidden="true">
            {service.art}
          </svg>
          <div className="panel-body reveal">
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
    </section>
  );
};

export default Services;
