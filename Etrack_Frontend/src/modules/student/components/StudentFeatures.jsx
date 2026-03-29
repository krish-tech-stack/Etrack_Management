import React from "react";
import { motion } from "framer-motion";
import { WifiIcon, MonitorIcon, ApertureIcon as TemperatureIcon, ThermometerIcon, ShieldIcon } from "lucide-react";

const FeatureCard = ({ icon, title, description, delay }) => (
  <motion.div
    className="glassmorphism rounded-lg p-6 neon-border"
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay, duration: 0.5 }}
    whileHover={{ y: -10, transition: { duration: 0.2 } }}
  >
    <div className="mb-4 p-3 rounded-full w-12 h-12 flex items-center justify-center bg-darker-blue">{icon}</div>
    <h3 className="font-orbitron text-xl font-semibold mb-3 text-white">{title}</h3>
    <p className="text-deep-gray">{description}</p>
  </motion.div>
);

export const StudentFeatures = () => (
  <section id="features" className="py-20 relative overflow-hidden">
    <div className="container mx-auto px-4">
      <motion.div className="text-center mb-16" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
        <h2 className="font-orbitron text-3xl md:text-4xl font-bold mb-4 tracking-wider">
          <span className="text-neon-green">Advanced</span> Monitoring Features
        </h2>
      </motion.div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <FeatureCard icon={<MonitorIcon className="text-neon-green" size={24} />} title="Smart Display Monitoring" description="Real-time tracking with issue detection." delay={0.1} />
        <FeatureCard icon={<WifiIcon className="text-cool-blue" size={24} />} title="Network Infrastructure" description="Continuous monitoring of network devices." delay={0.2} />
        <FeatureCard icon={<ThermometerIcon className="text-neon-green" size={24} />} title="Climate Control" description="Automated monitoring of AC systems." delay={0.3} />
        <FeatureCard icon={<ShieldIcon className="text-cool-blue" size={24} />} title="Security Systems" description="Surveillance with anomaly detection." delay={0.4} />
        <FeatureCard icon={<TemperatureIcon className="text-neon-green" size={24} />} title="Environmental Metrics" description="Temperature and humidity metrics." delay={0.5} />
      </div>
    </div>
  </section>
);

