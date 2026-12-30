import { useEffect, useState } from "react";
import { Navigate, Outlet, useParams } from "react-router-dom";
import i18n from "@/i18n";
import Layout from "./layout";

const supportedLanguages = ["en", "fr"];

function LanguageLayout() {
  const { lang } = useParams();
  const [readyLanguage, setReadyLanguage] = useState(null);

  const isSupported = supportedLanguages.includes(lang);

  useEffect(() => {
    if (!isSupported) return;

    let cancelled = false;

    i18n.changeLanguage(lang).then(() => {
      if (!cancelled) {
        setReadyLanguage(lang);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [lang, isSupported]);

  if (!isSupported) {
    return <Navigate to="/en" replace />;
  }

  if (readyLanguage !== lang) {
    return null;
  }

  return (
    <Layout>
      <Outlet />
    </Layout>
  );
}

export default LanguageLayout;
