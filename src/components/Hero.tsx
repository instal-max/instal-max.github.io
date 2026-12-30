import React, { useEffect, useRef } from "react";
import { company } from "../company";
import photo from "../images/hero.webp";
import phonePhoto from "../images/hero-phone.webp";
import "./Hero.css";

// Traced from hero.webp at 1600x1067; hero-phone.webp is the right half of the same photo
const wall = "M0 391L237 394M1500 130L1494 1080M1592 0L1588 1080";

const pipes = [
  "M1332 474V1080H1353V474Z",
  "M1340 476V1080",
  "M1304 356H1334Q1355 358 1355 378V398H1333V384Q1333 378 1327 378H1304Z",
  "M1336 412V426Q1325 428 1325 438Q1326 449 1333 450V460H1360L1371 451V418L1362 412Z",
  "M1323 396H1365L1366 412L1352 416H1336L1323 412Z",
  "M1325 460H1362V473L1355 476H1333L1325 472Z",
  "M1304 354H1317V379H1304Z",
];

const thermostat = [
  "M1398 413Q1412 403 1427 403Q1474 408 1474 437Q1472 470 1427 471Q1410 470 1397 460Z",
  "M1371 415Q1385 413 1394 408Q1400 420 1399 437Q1400 455 1393 466Q1383 460 1371 459Z",
  "M1402 429L1414 427M1402 441L1414 443M1447 423Q1460 425 1468 430M1448 431L1469 434M1448 440H1469M1447 448Q1460 447 1468 443",
];

const panel = [
  "M242 353H237V374H242Z",
  "M242 1080V336Q242 321 257 321H1288Q1303 321 1303 336V1080",
  "M260 1080V352Q260 341 271 341H1276Q1286 341 1286 352V1080",
];

const ribs = Array.from({ length: 13 }, (_, i) => {
  const right = 370 + i * 71;
  const left = right - 42;
  return `M${left} 1080V402Q${left} 387 ${left + 12} 387H${right - 12}Q${right} 387 ${right} 402V1080`;
});

const drawing = [wall, ...pipes, ...thermostat, ...panel, ...ribs];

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
          preserveAspectRatio="xMaxYMid slice"
          aria-hidden="true"
        >
          {drawing.map((d) => (
            <path key={d} pathLength="1" d={d} />
          ))}
        </svg>
        <picture className="hero-photo">
          <source media="(max-aspect-ratio: 3/4)" srcSet={phonePhoto} />
          <img src={photo} alt="" />
        </picture>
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
