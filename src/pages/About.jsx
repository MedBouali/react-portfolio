import { useTranslation } from "react-i18next";

import { Container, SectionTitle } from "@/components/ui";
import { AboutContent } from "@/features/about";

function About() {
  const { t } = useTranslation();

  return (
    <Container className="py-16">
      <SectionTitle eyebrow={t("about.eyebrow")} title={t("about.title")} />

      <section className="p-6">
        <AboutContent />
      </section>
    </Container>
  );
}

export default About;
