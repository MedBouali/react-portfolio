import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { fadeIn } from "@/lib/animations";
import { ContactForm } from "@/features/contact";

function ContactContent() {
  const { t } = useTranslation();

  return (
    <div className="mx-auto w-full max-w-xl text-center space-y-4">
      <motion.p
        className="text-sm text-muted-foreground leading-relaxed"
        {...fadeIn(0.3)}
      >
        {t("contact.description")}
        <br />
        {t("contact.subDescription")}
      </motion.p>

      <ContactForm />
    </div>
  );
}

export default ContactContent;
