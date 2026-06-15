import { motion } from "framer-motion";
import "./PageHeader.css";

function PageHeader({ icon: Icon, title, subtitle }) {
  return (
    <motion.div
      className="page-header"
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      {Icon && (
        <div className="page-header-icon">
          <Icon />
        </div>
      )}
      <div>
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </div>
    </motion.div>
  );
}

export default PageHeader;
