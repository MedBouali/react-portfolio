import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { useParams } from "react-router-dom";

import { fadeIn } from "@/lib/animations";
import { SocialLinks } from "@/components/common";
import { HeroDescription, TechStackBackground } from "@/features/home";
import { Button } from "@/components/ui";

function Hero() {
  const { t } = useTranslation();
  const { lang } = useParams();

  const heroHeight = "min-h-[calc(100vh-4.5rem)]";

  return (
    <div
      className={`${heroHeight} relative flex flex-col items-center justify-center gap-6 overflow-hidden px-4 py-20 text-center`}
    >
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <TechStackBackground />
      </div>

      <motion.div
        {...fadeIn(0)}
        className="relative inline-flex items-center gap-2 rounded-full border border-(--border) bg-(--surface) px-3 py-1.5 text-xs font-medium text-(--text-secondary)"
      >
        <span className="size-2 rounded-full bg-emerald-500" />
        {t("home.hero.availability")}
      </motion.div>

      <motion.h1
        {...fadeIn(0.1)}
        className="relative text-4xl md:text-4xl font-bold tracking-tight text-(--text-primary)"
      >
        {t("home.hero.name")}
      </motion.h1>

      <motion.h2
        {...fadeIn(0.2)}
        className="relative text-lg md:text-2xl font-medium text-primary"
      >
        {t("home.hero.role")}
      </motion.h2>

      <HeroDescription text={t("home.hero.description")} />

      <motion.div
        {...fadeIn(0.4)}
        className="relative flex flex-col sm:flex-row gap-3"
      >
        <Button to={`/${lang}/projects`} variant="primary">
          {t("home.hero.viewProjects")}
        </Button>

        <Button
          to={
            lang === "fr"
              ? "/bouali-mohammed-cv.pdf"
              : "/mohammed-bouali-resume.pdf"
          }
          variant="outline"
          target="_blank"
          rel="noopener noreferrer"
        >
          {t("home.hero.downloadResume")}
        </Button>
      </motion.div>

      <motion.div {...fadeIn(0.5)} className="py-3">
        <SocialLinks size="lg" />
      </motion.div>
    </div>
  );
}

export default Hero;
