import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";

import { fadeIn } from "@/lib/animations";
import { AboutSection } from "@/features/about";
import { CardSection } from "@/components/ui";

export default function AboutContent() {
  const { t } = useTranslation();

  const paragraphs = t("about.paragraphs", {
    returnObjects: true,
  });

  return (
    <CardSection className="text-center space-y-8 mx-auto">
      {paragraphs.map((text, i) => (
        <motion.div key={i} {...fadeIn(0.2 + i * 0.1)}>
          <AboutSection>{text}</AboutSection>
        </motion.div>
      ))}
    </CardSection>
  );
}
