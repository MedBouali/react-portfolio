import { motion } from "framer-motion";
import { fadeIn } from "@/lib/animations";

function SkillsList({ skills }) {
  return (
    <div className="space-y-4">
      {skills.map((group, i) => (
        <motion.div key={group.category} {...fadeIn(0.2 + i * 0.08)}>
          <h3 className="text-sm font-semibold uppercase tracking-wide mb-2">
            {group.category}
          </h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {group.items.join(" • ")}
          </p>
        </motion.div>
      ))}
    </div>
  );
}

export default SkillsList;
