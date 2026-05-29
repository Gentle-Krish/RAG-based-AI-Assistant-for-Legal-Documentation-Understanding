import { motion } from "framer-motion";

export default function FeatureCard({ icon: Icon, title, description, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      viewport={{ once: true }}
      className="feature-card"
    >
      {/* Header containing Icon & Title aligned horizontally */}
      <div className="flex items-center gap-3.5">
        <div className="feature-card-icon">
          <Icon size={20} className="feature-icon" />
        </div>
        <h3 className="feature-card-title">
          {title}
        </h3>
      </div>

      {/* Description paragraph below */}
      <p className="feature-card-description">
        {description}
      </p>
    </motion.div>
  );
}
