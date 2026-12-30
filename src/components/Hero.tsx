import React, { useEffect, useRef } from "react";
import { company } from "../company";
import photo from "../images/hero.webp";
import "./Hero.css";

// Traced from hero.webp at 1600x1067, ordered from the farthest section to the nearest
const radiatorSections = [
  "M305 1080L308 470Q312 428 345 427L620 420L640 1080",
  "M330 1080L333 500Q336 440 372 437L650 423L670 1080",
  "M362 1080L365 510Q368 446 405 443L700 427L715 433V1080",
  "M398 1080L400 520Q404 453 445 450L760 433L775 440V1080",
  "M433 1080L435 525Q440 461 485 458L820 440L840 447V1080",
  "M483 1080L484 535Q490 469 540 465L890 447L910 455V1080",
  "M539 1080L541 550Q549 480 605 475L980 457L1002 467V1080",
  "M608 1080L612 560Q622 495 680 490L1090 467L1112 483V1080",
  "M695 1080L703 595Q715 512 785 505L1210 480L1238 502V1080",
  "M818 1080L822 630Q835 538 915 529L1370 497L1405 525V1080",
  "M975 1080L985 700Q1000 572 1090 562L1550 515L1620 556V1080",
  "M1205 1080L1213 780Q1228 640 1345 622L1620 572V1080",
];

const openings = [
  "M783 1080L796 730Q800 680 820 660",
  "M914 1080L928 780Q936 700 976 686",
  "M1104 1080L1120 840Q1136 752 1212 738",
  "M1404 1080L1420 930Q1434 830 1492 824Q1546 828 1546 890Q1544 960 1524 1080",
];

const wall =
  "M0 272L605 281L1600 180M0 490L305 476M0 692L306 682M46 110L96 1080M276 200L300 440M486 206L491 420M605 281V416M760 268V432M912 253L906 450M1126 229L1113 480M1456 194L1436 522M96 0L104 96L740 122L744 0M98 190L776 206L780 0M812 256L1600 166M818 0L812 256M900 178L1600 30M900 178L906 0";

const Hero: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const update = () => {
      const section = sectionRef.current;
      if (!section) {
        return;
      }
      const travel = section.offsetHeight - window.innerHeight;
      const progress = travel > 0 ? Math.min(window.scrollY / travel, 1) : 0;
      section.style.setProperty("--progress", progress.toFixed(3));
      section.classList.toggle("is-drawing", progress > 0.2);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <section id="home" className="hero" ref={sectionRef}>
      <div className="hero-stage">
        <svg
          className="hero-drawing"
          viewBox="0 0 1600 1067"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <path pathLength="1" d={wall} />
          {radiatorSections.map((d) => (
            <path key={d} pathLength="1" d={d} />
          ))}
          {openings.map((d) => (
            <path key={d} pathLength="1" d={d} />
          ))}
        </svg>
        <div className="hero-photo">
          <img src={photo} alt="" />
        </div>
        <div className="hero-copy">
          <h1 className="rise">
            Centralne <br />
            Ogrzewanie <br />
            Wieluń
          </h1>
          <div className="hero-bottom rise">
            <p>
              Profesjonalny montaż centralnego ogrzewania, naprawa sterowników i
              wymiana pieca. Obsługujemy Wieluń i okolice.
            </p>
            <div className="hero-buttons">
              <a href={company.phoneHref} className="btn btn-primary">
                Zadzwoń teraz
              </a>
              <a href="#services" className="btn btn-secondary">
                Nasze usługi
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
