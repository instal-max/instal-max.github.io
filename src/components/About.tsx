import React from "react";
import radiator from "../images/radiator.webp";
import room from "../images/room.webp";
import "./About.css";

const About: React.FC = () => {
  return (
    <section id="about" className="about">
      <h2 className="reveal">
        Ponad 30 lat <br />
        doświadczenia.
      </h2>
      <p className="about-text reveal">
        Dzięki ponad 30-letniemu doświadczeniu w branży grzewczej, InstalMax
        świadczy usługi centralnego ogrzewania w Wieluniu i okolicach. Jesteśmy
        zaufanym dostawcą usług montażu, naprawy sterowników i wymiany pieców w
        regionie wieluńskim. Wnosimy wiedzę specjalistyczną, niezawodność i
        zaangażowanie do każdego projektu.
      </p>
      <img
        className="reveal"
        src={room}
        alt="Biały grzejnik pod oknem w pokoju"
        loading="lazy"
      />
      <img
        className="reveal"
        src={radiator}
        alt="Żeliwny grzejnik na tle zielonej ściany"
        loading="lazy"
      />
    </section>
  );
};

export default About;
