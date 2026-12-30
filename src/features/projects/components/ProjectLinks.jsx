import { useTranslation } from "react-i18next";

function ProjectLinks({ github, demo }) {
  const { t } = useTranslation();

  return (
    <div className="flex gap-4 text-sm">
      {github && (
        <a
          href={github}
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary hover:underline transition-all duration-300"
        >
          {t("projects.links.github")}
        </a>
      )}

      {demo && (
        <a
          href={demo}
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary hover:underline transition-all duration-300"
        >
          {t("projects.links.live")}
        </a>
      )}
    </div>
  );
}

export default ProjectLinks;
