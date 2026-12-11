import { motion } from "framer-motion";
import { fadeIn } from "@/lib/animations";
import { SocialLinks } from "@/components/common";
import { HeroDescription, TechStackBackground } from "@/features/home";
import { Button } from "@/components/ui";

function Hero() {
  const heroHeight = "min-h-[calc(100vh-4.5rem)]";
  const description =
    "I build accessible, responsive web applications with React, Next.js, and TypeScript, combining clean architecture with polished, intuitive interfaces.";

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
        Open to frontend opportunities
      </motion.div>

      <motion.h1
        {...fadeIn(0.1)}
        className="relative text-4xl md:text-4xl font-bold tracking-tight text-(--text-primary)"
      >
        Mohammed Bouali
      </motion.h1>

      <motion.h2
        {...fadeIn(0.2)}
        className="relative text-lg md:text-2xl font-medium text-primary"
      >
        Frontend Developer
      </motion.h2>

      <HeroDescription text={description} />

      <motion.div
        {...fadeIn(0.4)}
        className="relative flex flex-col sm:flex-row gap-3"
      >
        <Button to="/projects" variant="primary">
          View My Projects
        </Button>

        <Button
          to="/mohammed-bouali-resume.pdf"
          variant="outline"
          target="_blank"
          rel="noopener noreferrer"
        >
          Download Resume
        </Button>
      </motion.div>

      <motion.div {...fadeIn(0.5)} className="py-3">
        <SocialLinks size="lg" />
      </motion.div>
    </div>
  );
}

export default Hero;
