import React from "react";
import { motion } from "framer-motion";

export const StudentAbout = () => {
  const fadeUp = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };

  return (
    <section id="about" className="py-20 relative overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div className="text-center mb-12" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <h2 className="font-orbitron text-3xl md:text-4xl font-bold text-white tracking-wider">
            About <span className="text-neon-green">ETrack</span> Property System
          </h2>
        </motion.div>
        <div className="flex flex-col md:flex-row items-center gap-12">
          <motion.div className="md:w-1/2 p-0" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <h3 className="font-orbitron text-xl font-semibold text-white">What is ETrack?</h3>
            <p className="text-deep-gray text-sm mt-3">
              ETrack is a digital property and infrastructure management platform tailored for students and institutions.
            </p>
            <h3 className="font-orbitron text-xl font-semibold text-white mt-6">How It Helps</h3>
            <ul className="text-deep-gray text-sm list-disc list-inside space-y-2 mt-2">
              <li>One-tap issue reporting and tracking</li>
              <li>Dashboard access to room & maintenance data</li>
              <li>Predictive alerts using analytics</li>
            </ul>
          </motion.div>
          <motion.div className="md:w-1/2" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <div className="h-64 rounded-xl bg-darker-blue border border-cool-blue/30 flex items-center justify-center text-deep-gray">
              Student module overview
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

