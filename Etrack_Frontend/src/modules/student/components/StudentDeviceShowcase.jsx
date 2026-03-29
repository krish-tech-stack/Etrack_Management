import React from "react";
import { motion } from "framer-motion";
import { Laptop, Monitor, AirVent, Cctv } from "lucide-react";

export const StudentDeviceShowcase = () => {
  return (
    <section id="devices" className="py-20 relative overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div className="text-center mb-16" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}>
          <h2 className="font-orbitron text-3xl md:text-4xl font-bold mb-4 tracking-wider">
            <span className="text-cool-blue">Monitored</span> Devices
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <DeviceCard title="Smart Displays & Monitors" icon={<Monitor size={72} className="text-cool-blue" />} />
          <DeviceCard title="Climate Control Systems" icon={<AirVent size={72} className="text-neon-green" />} />
          <DeviceCard title="Surveillance Systems" icon={<Cctv size={72} className="text-cool-blue" />} />
          <DeviceCard title="Computing Infrastructure" icon={<Laptop size={72} className="text-neon-green" />} />
        </div>
      </div>
    </section>
  );
};

const DeviceCard = ({ title, icon }) => (
  <motion.div className="glassmorphism rounded-lg overflow-hidden" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}>
    <div className="grid grid-cols-1 md:grid-cols-3">
      <div className="md:col-span-1 h-48 bg-darker-blue flex items-center justify-center">{icon}</div>
      <div className="md:col-span-2 p-6">
        <h3 className="font-orbitron text-xl font-semibold mb-2 text-white">{title}</h3>
        <p className="text-deep-gray text-sm">Managed and monitored in real-time through ETrack.</p>
      </div>
    </div>
  </motion.div>
);

