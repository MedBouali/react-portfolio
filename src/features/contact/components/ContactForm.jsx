import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { fadeIn } from "@/lib/animations";
import { Button, FormField, Alert } from "@/components/ui";
import { useContactForm } from "@/features/contact";

function ContactForm() {
  const { t } = useTranslation();
  const { formRef, loading, success, error, handleSubmit } = useContactForm();

  return (
    <motion.form
      ref={formRef}
      onSubmit={handleSubmit}
      className="mx-auto space-y-4"
      {...fadeIn(0.3)}
    >
      {success && <Alert type="success">{t("contact.form.success")}</Alert>}

      {error && <Alert type="error">{error}</Alert>}

      <FormField
        name="name"
        type="text"
        placeholder={t("contact.form.name")}
        required
      />

      <FormField
        name="email"
        type="email"
        placeholder={t("contact.form.email")}
        required
      />

      <FormField
        as="textarea"
        name="message"
        rows="6"
        placeholder={t("contact.form.message")}
        required
      />

      <Button type="submit" disabled={loading} className="w-full">
        {loading ? t("contact.form.sending") : t("contact.form.submit")}
      </Button>
    </motion.form>
  );
}

export default ContactForm;
