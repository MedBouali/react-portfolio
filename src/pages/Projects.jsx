import { useTranslation } from "react-i18next";

import { Container, SectionTitle } from "@/components/ui";
import { ProjectsList } from "@/features/projects";

function Projects() {
  const { t } = useTranslation();

  return (
    <Container className="py-16">
      <SectionTitle
        eyebrow={t("projects.eyebrow")}
        title={t("projects.title")}
      />

      <div className="p-6">
        <ProjectsList />
      </div>
    </Container>
  );
}

export default Projects;
