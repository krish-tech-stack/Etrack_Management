import React from "react";

export const StudentStatsSection = () => {
  return (
    <section className="bg-[#0f1115] py-12">
      <div className="mx-auto max-w-6xl px-4">
        <div className="text-center">
          <h3 className="text-sky-400 text-base font-semibold mb-2">Our Stats</h3>
          <h2 className="text-white text-2xl md:text-4xl font-bold mb-8">5000+ Assets Managed</h2>
        </div>
        <div className="flex flex-col md:flex-row justify-around items-center gap-6">
          <StatCard value="350+" label="Monitors" colorClass="text-sky-400" />
          <StatCard value="420+" label="CC Cams" colorClass="text-neon-green" />
          <StatCard value="95+" label="ACs" colorClass="text-pink-400" />
        </div>
      </div>
    </section>
  );
};

const StatCard = ({ value, label, colorClass }) => (
  <div className="bg-[#1c1e24]/90 rounded-xl p-6 text-center w-full max-w-xs hover:scale-105 transition-all duration-300">
    <div className={`text-3xl md:text-5xl font-bold ${colorClass}`}>{value}</div>
    <div className="text-slate-400 text-sm md:text-base mt-2">{label}</div>
  </div>
);

