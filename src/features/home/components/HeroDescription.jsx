import { motion } from "framer-motion";
import { fadeUp } from "@/lib/animations";

function HeroDescription({ text }) {
  return (
    <motion.div
      {...fadeUp(0.3, 20, 0.6)}
      className="relative text-base md:text-md leading-7 md:leading-8 max-w-2xl text-(--text-secondary)"
    >
      {text}
    </motion.div>
  );
}

export default HeroDescription;
