import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("cookie-consent");
    if (!consent) {
      setVisible(true);
    }
  }, []);

  if (!visible) return null;

  const acceptCookies = () => {
    localStorage.setItem("cookie-consent", "accepted");
    setVisible(false);
  };

  const refuseCookies = () => {
    localStorage.setItem("cookie-consent", "refused");
    setVisible(false);
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-neutral-900 text-white p-4">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <p className="text-sm text-neutral-200">
          Nous utilisons des cookies pour améliorer votre expérience.{" "}
          <Link to="/cookies" className="underline text-white">
            Gérer mes cookies
          </Link>
        </p>

        <div className="flex gap-2">
          <button
            onClick={refuseCookies}
            className="px-4 py-2 rounded bg-neutral-700 hover:bg-neutral-600 transition-colors"
          >
            Refuser
          </button>
          <button
            onClick={acceptCookies}
            className="px-4 py-2 rounded bg-green-600 hover:bg-green-500 font-semibold transition-colors"
          >
            Accepter
          </button>
        </div>
      </div>
    </div>
  );
}
