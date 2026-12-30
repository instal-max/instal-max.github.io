import React from "react";
import { company } from "../company";
import "./Hero.css";

const radiatorSections = Array.from({ length: 10 }, (_, i) => 40 + i * 58);

const Radiator: React.FC = () => (
  <svg className="hero-radiator" viewBox="0 0 760 430" aria-hidden="true">
    <defs>
      <linearGradient id="enamel">
        <stop offset="0" stopColor="#aeb4bf" />
        <stop offset="0.22" stopColor="#f4f3f2" />
        <stop offset="0.5" stopColor="#ffffff" />
        <stop offset="0.8" stopColor="#d5d5da" />
        <stop offset="1" stopColor="#8f96a4" />
      </linearGradient>
      <linearGradient id="slot">
        <stop offset="0" stopColor="#5c6373" />
        <stop offset="1" stopColor="#a9aeb9" />
      </linearGradient>
      <linearGradient id="warmth" x2="0" y2="1">
        <stop offset="0.1" stopColor="#ff6b35" stopOpacity="0" />
        <stop offset="1" stopColor="#ff6b35" stopOpacity="0.65" />
      </linearGradient>
      <linearGradient id="pipe">
        <stop offset="0" stopColor="#8c4a2f" />
        <stop offset="0.4" stopColor="#f0b394" />
        <stop offset="1" stopColor="#93502f" />
      </linearGradient>
      <radialGradient id="shadow">
        <stop offset="0" stopColor="#3a2a2a" stopOpacity="0.4" />
        <stop offset="1" stopColor="#3a2a2a" stopOpacity="0" />
      </radialGradient>
    </defs>

    <ellipse cx="350" cy="404" rx="350" ry="24" fill="url(#shadow)" />
    <g className="radiator-body">
      <rect x="54" y="52" width="560" height="26" fill="#8a909d" />
      <rect x="54" y="322" width="612" height="26" fill="#8a909d" />
      <rect x="60" y="360" width="16" height="44" rx="5" fill="#9298a5" />
      <rect x="582" y="360" width="16" height="44" rx="5" fill="#9298a5" />
      {radiatorSections.map((x) => (
        <g key={x}>
          <rect x={x} y="20" width="54" height="360" rx="25" fill="url(#enamel)" />
          <rect x={x + 22} y="88" width="10" height="222" rx="5" fill="url(#slot)" />
        </g>
      ))}
      <g className="radiator-heat">
        {radiatorSections.map((x, i) => (
          <rect
            key={x}
            x={x}
            y="20"
            width="54"
            height="360"
            rx="25"
            fill="url(#warmth)"
            style={{ animationDelay: `${1.4 + (9 - i) * 0.15}s` }}
          />
        ))}
      </g>

      <rect x="656" y="335" width="18" height="70" fill="url(#pipe)" />
      <rect x="644" y="316" width="42" height="38" rx="6" fill="#c9ccd3" />
      <rect x="640" y="236" width="50" height="82" rx="14" fill="#000d10" />
      <rect x="640" y="290" width="50" height="7" fill="#ff6b35" />
      <path
        d="M653 250v32M665 250v32M677 250v32"
        stroke="#4a5458"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </g>
  </svg>
);

const Hero: React.FC = () => {
  return (
    <section id="home" className="hero">
      <div className="hero-clouds" aria-hidden="true" />
      <p className="hero-wordmark drop-in" translate="no">
        {company.name}
      </p>
      <div className="hero-stage">
        <Radiator />
        <h1 className="drop-in">Centralne Ogrzewanie</h1>
      </div>
      <div className="hero-bottom">
        <p className="drop-in">
          Profesjonalny montaż centralnego ogrzewania, naprawa sterowników i
          wymiana pieca. Obsługujemy Wieluń i okolice.
        </p>
        <div className="hero-buttons">
          <a href={company.phoneHref} className="btn btn-primary drop-in">
            Zadzwoń teraz
          </a>
          <a href="#services" className="btn btn-secondary drop-in">
            Nasze usługi
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
