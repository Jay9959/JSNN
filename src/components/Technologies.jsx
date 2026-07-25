import { motion } from 'framer-motion';
import { technologies } from '../data/technologies';
import SectionTitle from './SectionTitle';

const Technologies = () => {
  return (
    <section className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-dark-950 to-dark-900" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(14,165,233,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(14,165,233,0.02)_1px,transparent_1px)] bg-[size:50px_50px]" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <SectionTitle
          title="Technologies"
          subtitle="We leverage the latest and most powerful technologies to build robust, scalable solutions."
        />

        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {technologies.map((tech, index) => (
            <motion.div
              key={tech.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="glass-card p-6 text-center group"
            >
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${tech.color} flex items-center justify-center mx-auto mb-4 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}>
                <span className="text-2xl font-bold text-white">
                  {tech.name.charAt(0)}
                </span>
              </div>
              <h3 className="text-lg font-bold mb-2 text-white">{tech.name}</h3>
              <span className="text-xs font-medium text-primary-400 bg-primary-500/10 px-3 py-1 rounded-full">
                {tech.category}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Technologies;
