import React from "react";
import "./Stats.css";

const Stats: React.FC = () => {
  return (
    <section className="stats">
      <h2 className="reveal">
        Od prostych napraw po kompletne instalacje.
      </h2>
      <p className="stats-text reveal">
        Specjalizujemy się w kompleksowych rozwiązaniach grzewczych - od
        prostych napraw sterowników po kompletne instalacje centralnego
        ogrzewania i wymianę pieców. Nasze zaangażowanie w jakość wykonania i
        zadowolenie klientów uczyniło nas preferowanym wyborem w zakresie usług
        grzewczych.
      </p>
      <p className="stat reveal">
        <strong>500+</strong> Projektów
      </p>
      <p className="stat reveal">
        <strong>30+</strong> Lat doświadczenia
      </p>
    </section>
  );
};

export default Stats;
