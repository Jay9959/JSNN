import { motion } from 'framer-motion';
import * as LucideIcons from 'lucide-react';

const ServiceCard = ({ service, index }) => {
  const Icon = LucideIcons[service.icon];
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -10, scale: 1.02 }}
      className="glass-card p-6 sm:p-8 hover:border-primary-500/50 transition-all duration-300 group"
    >
      <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
        <Icon className="w-7 h-7 text-white" />
      </div>
      <h3 className="text-xl font-bold mb-3 text-white group-hover:text-primary-400 transition-colors">
        {service.title}
      </h3>
      <p className="text-gray-400 leading-relaxed">
        {service.description}
      </p>
    </motion.div>
  );
};

export default ServiceCard;
