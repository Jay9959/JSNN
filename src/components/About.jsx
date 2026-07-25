import { motion } from 'framer-motion';
import { FileText, Users, Target, Award } from 'lucide-react';
import SectionTitle from './SectionTitle';

const About = () => {
  const features = [
    {
      icon: FileText,
      title: 'Data Accuracy',
      description: 'We ensure 99.9% accuracy in all data entry and document processing services.'
    },
    {
      icon: Users,
      title: 'Expert Team',
      description: 'Our team of skilled data entry specialists brings years of experience to every project.'
    },
    {
      icon: Target,
      title: 'Client Focused',
      description: 'We prioritize your goals and work collaboratively to deliver solutions that exceed expectations.'
    },
    {
      icon: Award,
      title: 'Quality Driven',
      description: 'We maintain the highest standards of quality in every aspect of our data management process.'
    }
  ];

  return (
    <section className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-dark-950 to-dark-900" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(14,165,233,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(14,165,233,0.02)_1px,transparent_1px)] bg-[size:50px_50px]" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <SectionTitle
          title="About Us"
          subtitle="Transforming your documents and data into organized, accessible digital assets that drive business efficiency."
        />

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-2xl sm:text-3xl font-bold mb-6 text-white">
              We Are <span className="gradient-text">JSNN GLOBAL</span>
            </h3>
            <p className="text-gray-400 mb-6 leading-relaxed">
              At JSNN GLOBAL, we specialize in professional data entry and document scanning services. Our mission is to help businesses transform their physical documents into organized digital formats, making information easily accessible and manageable.
            </p>
            <p className="text-gray-400 mb-6 leading-relaxed">
              With a team of dedicated professionals and state-of-the-art scanning equipment, we've helped numerous businesses across various industries digitize their operations and achieve remarkable efficiency improvements.
            </p>
            <div className="grid grid-cols-2 gap-6">
              <div className="glass-card p-4 text-center">
                <div className="text-3xl font-bold gradient-text mb-1">3+</div>
                <div className="text-gray-400 text-sm">Years Experience</div>
              </div>
              <div className="glass-card p-4 text-center">
                <div className="text-3xl font-bold gradient-text mb-1">99.9%</div>
                <div className="text-gray-400 text-sm">Accuracy Rate</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="glass-card p-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary-500/10 rounded-full blur-3xl" />
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-purple-500/10 rounded-full blur-3xl" />
              <div className="relative z-10">
                <h4 className="text-xl font-bold mb-6 text-white">Our Values</h4>
                <ul className="space-y-4">
                  {['Accuracy & Precision', 'Data Security', 'Client-Centric Approach', 'Confidentiality & Trust'].map((value, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-center gap-3"
                    >
                      <div className="w-2 h-2 rounded-full bg-primary-500" />
                      <span className="text-gray-300">{value}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="glass-card p-6 text-center group"
              >
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Icon className="w-7 h-7 text-white" />
                </div>
                <h4 className="text-lg font-bold mb-2 text-white">{feature.title}</h4>
                <p className="text-gray-400 text-sm">{feature.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default About;
