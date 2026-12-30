import { useLocation, useNavigate, useParams } from "react-router-dom";

const LANGUAGES = [
  { code: "en", label: "EN", name: "English" },
  { code: "fr", label: "FR", name: "Français" },
];

function LanguageSwitcher() {
  const navigate = useNavigate();
  const location = useLocation();
  const { lang } = useParams();

  const currentLanguage = LANGUAGES.some((language) => language.code === lang)
    ? lang
    : "en";

  const switchLanguage = () => {
    const nextLanguage = currentLanguage === "en" ? "fr" : "en";

    const pathWithoutLanguage = location.pathname.replace(
      /^\/(en|fr)(?=\/|$)/,
      "",
    );

    navigate(
      `/${nextLanguage}${pathWithoutLanguage}${location.search}${location.hash}`,
    );
  };

  const nextLanguage = currentLanguage === "en" ? "fr" : "en";

  return (
    <button
      type="button"
      onClick={switchLanguage}
      aria-label={`Switch language to ${LANGUAGES.find((language) => language.code === nextLanguage).name}`}
      className="text-sm font-medium text-(--text-secondary) hover:text-(--text-primary) transition-colors cursor-pointer"
    >
      {LANGUAGES.find((language) => language.code === currentLanguage).label}
    </button>
  );
}

export default LanguageSwitcher;
