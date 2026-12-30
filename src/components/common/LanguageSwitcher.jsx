import { useLocation, useNavigate, useParams } from "react-router-dom";
import { UsIcon, FrIcon } from "@/components/common/flags";

const LANGUAGES = [
  { code: "en", name: "English", Icon: UsIcon },
  { code: "fr", name: "Français", Icon: FrIcon },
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

  const CurrentIcon = LANGUAGES.find(
    (language) => language.code === currentLanguage,
  ).Icon;

  const nextLanguageName = LANGUAGES.find(
    (language) => language.code === nextLanguage,
  ).name;

  return (
    <button
      type="button"
      onClick={switchLanguage}
      aria-label={`Switch language to ${nextLanguageName}`}
      title={`Switch language to ${nextLanguageName}`}
      className="p-1 transition hover:text-(--text) cursor-pointer"
    >
      <CurrentIcon className="h-5 w-5 rounded-full overflow-hidden" />
    </button>
  );
}

export default LanguageSwitcher;
