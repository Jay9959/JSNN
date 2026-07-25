import { motion } from 'framer-motion';
import { FileText, Users, Target, Shield, Clock, Headphones } from 'lucide-react';
import SectionTitle from './SectionTitle';

const WhyChooseUs = () => {
  const reasons = [
    {
      icon: FileText,
      title: 'High Accuracy Rate',
      description: 'We maintain 99.9% accuracy in all data entry and document processing services.'
    },
    {
      icon: Users,
      title: 'Experienced Team',
      description: 'Our team brings years of expertise in data management and document scanning.'
    },
    {
      icon: Target,
      title: 'Fast Turnaround',
      description: 'We deliver projects quickly without compromising on quality or accuracy.'
    },
    {
      icon: Shield,
      title: 'Data Security',
      description: 'Your data is protected with strict security measures and confidentiality protocols.'
    },
    {
      icon: Clock,
      title: '24/7 Support',
      description: 'Our team is available around the clock to address your needs and concerns.'
    },
    {
      icon: Headphones,
      title: 'Cost-Effective',
      description: 'We offer competitive pricing without sacrificing the quality of our services.'
    }
  ];

  return (
    <section className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-dark-950 to-dark-900" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(14,165,233,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(14,165,233,0.02)_1px,transparent_1px)] bg-[size:50px_50px]" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <SectionTitle
          title="Why Choose Us"
          subtitle="Partner with us for reliable data entry and document scanning services that drive business efficiency."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="glass-card p-8 group"
              >
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-white">{reason.title}</h3>
                <p className="text-gray-400 leading-relaxed">{reason.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
