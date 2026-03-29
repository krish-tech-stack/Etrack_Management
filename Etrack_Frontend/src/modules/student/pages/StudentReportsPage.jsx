import React, { useEffect, useState } from "react";
import { FaSearch, FaServer, FaKeyboard, FaFan, FaExclamationTriangle } from "react-icons/fa";
import { fetchReports } from "../services/studentApi";

const typeIcons = { server: <FaServer />, keyboard: <FaKeyboard />, fan: <FaFan /> };

export const StudentReportsPage = () => {
  const [reports, setReports] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        const data = await fetchReports();
        setReports(data || []);
      } catch (error) {
        console.error("Error fetching reports:", error);
      }
    };
    load();
  }, []);

  const filteredReports = reports.filter(
    (report) =>
      report.deviceName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      report.deviceBarcode?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <section className="w-full min-h-screen bg-charcoal text-white px-4 py-6 mt-12">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-white mb-4">My Reports</h1>
        <p className="text-deep-gray mb-6">Track and manage your reported issues</p>

        <div className="relative w-full max-w-md mb-6">
          <input
            type="text"
            placeholder="Search reports..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-darker-blue text-white py-2 pl-10 pr-4 rounded-lg border border-glow-blue focus:outline-none"
          />
          <FaSearch className="absolute top-2.5 left-3 text-deep-gray" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {filteredReports.map((report) => {
            const type = report.deviceName?.toLowerCase().includes("keyboard")
              ? "keyboard"
              : report.deviceName?.toLowerCase().includes("server")
              ? "server"
              : report.deviceName?.toLowerCase().includes("fan")
              ? "fan"
              : null;
            return (
              <div key={report._id} className="bg-dark-blue p-6 rounded-xl shadow-md hover:shadow-neon-green transition">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3 text-cool-blue text-2xl">
                    {typeIcons[type] || <FaExclamationTriangle />}
                    <span className="text-lg font-semibold text-white">{report.deviceName || "Unknown"}</span>
                  </div>
                  <span className="bg-yellow-400 text-black text-xs font-semibold px-2 py-1 rounded">{report.status || "Pending"}</span>
                </div>
                <p className="text-sm mb-1"><span className="text-deep-gray">Barcode:</span> {report.deviceBarcode}</p>
                <p className="text-sm mb-2"><span className="text-deep-gray">Reported Status:</span> <span className="text-red-400 font-semibold">{report.deviceStatus}</span></p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

