import { useTranslation } from "react-i18next";

import { Container, SectionTitle } from "@/components/ui";
import { ResumeContent } from "@/features/resume";

function Resume() {
  const { t } = useTranslation();

  return (
    <Container className="py-16">
      <SectionTitle eyebrow={t("resume.eyebrow")} title={t("resume.title")} />

      <div className="p-6">
        <ResumeContent />
      </div>
    </Container>
  );
}

export default Resume;
