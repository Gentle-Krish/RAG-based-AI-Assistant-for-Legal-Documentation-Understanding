import { motion } from "framer-motion";

export default function FeatureCard({ icon: Icon, title, description, color = "blue", delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      viewport={{ once: true }}
      whileHover={{ y: -4, transition: { duration: 0.2 }, borderColor: "var(--primary)" }}
      className="rounded-2xl p-5 flex flex-col gap-3 cursor-default transition-all duration-300"
      style={{
        background: "var(--card)",
        border: "1px solid var(--card-border)",
        boxShadow: "var(--shadow-blue)",
      }}
    >
      {/* Header Row */}
      <div className="flex items-center gap-3.5">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{
            background: "var(--primary-glow)",
            border: "1px solid var(--primary-border)",
          }}
        >
          <Icon size={18} color="var(--primary)" />
        </div>
        <h3 className="text-base font-bold leading-tight" style={{ color: "var(--on-surface)" }}>
          {title}
        </h3>
      </div>

      {/* Description */}
      <p className="text-sm leading-relaxed font-normal" style={{ color: "var(--text-muted)" }}>
        {description}
      </p>
    </motion.div>
  );
}
