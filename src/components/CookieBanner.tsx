import React, { useEffect, useState } from "react";
import { company } from "../company";
import "./CookieBanner.css";

const COOKIE_NAME = "cookie-notice-instalmax";
const ONE_YEAR = 60 * 60 * 24 * 365;

const wasDismissed = () =>
  document.cookie.split("; ").includes(`${COOKIE_NAME}=ok`);

const CookieBanner: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showDetails, setShowDetails] = useState(false);

  useEffect(() => setIsOpen(!wasDismissed()), []);

  if (!isOpen) {
    return null;
  }

  const dismiss = () => {
    document.cookie = `${COOKIE_NAME}=ok; max-age=${ONE_YEAR}; path=/; SameSite=Lax`;
    setIsOpen(false);
  };

  return (
    <section className="cookie-banner drop-in" aria-labelledby="cookie-title">
      <h2 id="cookie-title">{company.name} używa plików cookie</h2>
      <p>
        Tylko niezbędnych do działania strony. Nie śledzimy Cię i nie
        wyświetlamy reklam.
      </p>
      <div id="cookie-details" className="cookie-details" hidden={!showDetails}>
        <p>
          Zapisujemy jeden plik cookie o nazwie „{COOKIE_NAME}”. Przez 12
          miesięcy pamięta on, że ta informacja została zamknięta.
        </p>
        <p>
          Czcionki pobieramy z serwerów Google, które otrzymują przy tym Twój
          adres IP.
        </p>
      </div>
      <div className="cookie-buttons">
        <button type="button" className="btn btn-primary" onClick={dismiss}>
          OK
        </button>
        <button
          type="button"
          className="btn btn-secondary"
          aria-expanded={showDetails}
          aria-controls="cookie-details"
          onClick={() => setShowDetails(!showDetails)}
        >
          Szczegóły
        </button>
      </div>
    </section>
  );
};

export default CookieBanner;
