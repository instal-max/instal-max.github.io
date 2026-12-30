import React from "react";
import "./About.css";

const About: React.FC = () => {
  return (
    <section id="about" className="about">
      <h2 className="reveal">O firmie InstalMax</h2>
      <div className="about-content">
        <div className="about-text reveal">
          <p>
            Dzięki ponad 30-letniemu doświadczeniu w branży grzewczej, InstalMax
            świadczy usługi centralnego ogrzewania w Wieluniu i okolicach.
            Jesteśmy zaufanym dostawcą usług montażu, naprawy sterowników i
            wymiany pieców w regionie wieluńskim. Wnosimy wiedzę
            specjalistyczną, niezawodność i zaangażowanie do każdego projektu.
          </p>
          <p>
            Specjalizujemy się w kompleksowych rozwiązaniach grzewczych - od
            prostych napraw sterowników po kompletne instalacje centralnego
            ogrzewania i wymianę pieców. Nasze zaangażowanie w jakość wykonania
            i zadowolenie klientów uczyniło nas preferowanym wyborem w zakresie
            usług grzewczych.
          </p>
        </div>
        <div className="stats">
          <p className="stat reveal">
            <strong>500+</strong> Projektów
          </p>
          <p className="stat reveal">
            <strong>30+</strong> Lat doświadczenia
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
