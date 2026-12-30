import { useTranslation } from "react-i18next";

import { Container, SectionTitle } from "@/components/ui";
import { TechStack } from "@/features/skills";

function Skills() {
  const { t } = useTranslation();

  return (
    <Container className="py-16">
      <SectionTitle eyebrow={t("skills.eyebrow")} title={t("skills.title")} />

      <section className="p-6">
        <TechStack />
      </section>
    </Container>
  );
}

export default Skills;
