import { useTranslation } from "react-i18next";
import { Container, SectionTitle } from "@/components/ui";
import { ContactContent } from "@/features/contact";

function Contact() {
  const { t } = useTranslation();

  return (
    <Container className="py-16">
      <SectionTitle eyebrow={t("contact.eyebrow")} title={t("contact.title")} />
      <div className="p-6">
        <ContactContent />
      </div>
    </Container>
  );
}

export default Contact;
