import React from "react";
import "./Features.css";

interface FeatureItem {
  title: string;
  description: string;
}

const Features: React.FC = () => {
  const features: FeatureItem[] = [
    {
      title: "Serwis awaryjny",
      description: "Naprawy awaryjne, gdy najbardziej ich potrzebujesz",
    },
    {
      title: "Certyfikowani technicy",
      description: "Specjaliści od systemów grzewczych",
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

  return (
    <section className="features">
      <h2 className="reveal">
        Ponad 30 lat doświadczenia, zaufany serwis i konkurencyjne ceny.
      </h2>
      <div className="features-grid">
        {features.map((feature) => (
          <div key={feature.title} className="feature-item reveal">
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Features;
