import { motion, useReducedMotion } from "framer-motion";
import { TECH_STACK } from "@/constants/techStack";

function TechStackBackground() {
  const reduceMotion = useReducedMotion();

  const items = [
    TECH_STACK.frontend[0],
    TECH_STACK.frontend[1],
    TECH_STACK.frontend[3],
    TECH_STACK.frontend[4],
    TECH_STACK.ui[0],
    TECH_STACK.backend[0],
    TECH_STACK.tools[0],
    TECH_STACK.frontend[2],
  ];

  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 hidden md:block overflow-hidden pointer-events-none"
    >
      <motion.div
        className="absolute"
        animate={reduceMotion ? undefined : { scale: [1, 1.08, 1] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />

      {items.map((tech, index) => {
        const Icon = tech.icon;

        return (
          <motion.div
            key={tech.name}
            className="absolute size-11 md:size-12 flex items-center justify-center rounded-xl border border-secondary/10 bg-secondary/5 text-secondary/35 backdrop-blur-sm"
            style={{
              left: `${14 + (index % 4) * 23}%`,
              top: `${18 + Math.floor(index / 4) * 35}%`,
            }}
            animate={
              reduceMotion
                ? undefined
                : {
                    y: [0, -8, 0],
                    rotate: [0, index % 2 ? 3 : -3, 0],
                  }
            }
            transition={{
              duration: 8 + index,
              repeat: Infinity,
              ease: "easeInOut",
              delay: index * 0.35,
            }}
          >
            <Icon className="text-xl md:text-2xl" />
          </motion.div>
        );
      })}
    </div>
  );
}

export default TechStackBackground;
