import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Monitor, WifiIcon, Keyboard, Mouse, Fan, Lightbulb, AirVent, X, Check } from "lucide-react";
import { createPortal } from "react-dom";
import { toast } from "react-toastify";
import StudentBarcodeScanner from "./StudentBarcodeScanner";
import StudentBarcodeSearch from "./StudentBarcodeSearch";
import { createComplaint } from "../services/studentApi";

const ProductCardModal = ({ product, onClose }) => {
  const [isReporting, setIsReporting] = useState(false);
  const [reportText, setReportText] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState("");

  const handleSubmit = async () => {
    if (!reportText.trim()) return toast.error("Please provide a description of the issue.");
    if (!status) return toast.error("Please select a status.");

    setIsSubmitting(true);
    try {
      await createComplaint({
        deviceBarcode: product?.barcode || "",
        deviceName: product?.name || "Unknown",
        deviceStatus: status,
        description: reportText,
        deviceModel: product?.model || "Unknown",
      });
      toast.success("Report submitted successfully!");
      setIsSubmitting(false);
      setIsReporting(false);
      setReportText("");
      setStatus("");
      onClose();
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to submit report.");
      setIsSubmitting(false);
    }
  };

  const modalContent = (
    <AnimatePresence>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/80 backdrop-blur-sm p-4">
        <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="glassmorphism relative rounded-2xl w-full max-w-md overflow-hidden">
          <div className="p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-orbitron font-bold text-neon-green">Device Details</h2>
              <button onClick={onClose} className="text-deep-gray hover:text-white" aria-label="Close"><X className="w-6 h-6" /></button>
            </div>

            {!isReporting && !isSubmitting ? (
              <>
                <div className="space-y-2 text-white mb-4">
                  <p><strong>Type:</strong> {product?.name || "Unknown"}</p>
                  <p><strong>Model:</strong> {product?.model || "Unknown"}</p>
                  <p><strong>Status:</strong> {product?.status || "unknown"}</p>
                  <p><strong>Location:</strong> {product?.location?.floor?.name}, {product?.location?.hall?.name}, {product?.location?.room?.name}</p>
                </div>
                <div className="flex justify-end mt-6">
                  <motion.button type="button" onClick={() => setIsReporting(true)} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="px-4 py-2 rounded-lg bg-gradient-to-r from-cool-blue to-neon-green text-charcoal font-medium">
                    Report Issue
                  </motion.button>
                </div>
              </>
            ) : isReporting && !isSubmitting ? (
              <>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-deep-gray mb-2">Status</label>
                  <select value={status} onChange={(e) => setStatus(e.target.value)} className="w-full p-3 bg-charcoal/50 border border-deep-gray/30 rounded-lg text-white">
                    <option value="" disabled>Select Status</option>
                    <option value="working">Working</option>
                    <option value="not-working">Not Working</option>
                  </select>
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-deep-gray mb-2">Issue Details</label>
                  <textarea value={reportText} onChange={(e) => setReportText(e.target.value)} className="w-full p-3 bg-charcoal/50 border border-deep-gray/30 rounded-lg text-white" rows="4" placeholder="Describe the issue..." />
                </div>
                <div className="flex justify-between">
                  <motion.button type="button" onClick={() => setIsReporting(false)} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="px-4 py-2 rounded-lg border border-deep-gray/30 text-white">Cancel</motion.button>
                  <motion.button type="button" onClick={handleSubmit} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="px-4 py-2 rounded-lg bg-gradient-to-r from-cool-blue to-neon-green text-charcoal font-medium" disabled={isSubmitting}>
                    {isSubmitting ? "Submitting..." : "Submit"}
                  </motion.button>
                </div>
              </>
            ) : (
              <motion.div className="text-center py-6">
                <Check className="w-12 h-12 text-neon-green mx-auto mb-4" />
                <p className="text-lg text-white">Report submitted successfully!</p>
              </motion.div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
  return createPortal(modalContent, document.body);
};

export const StudentHero = () => {
  const [showScanner, setShowScanner] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [notFound, setNotFound] = useState(false);

  const electronicItems = {
    MONITOR: { icon: Monitor, name: "Monitor" },
    KEYBOARD: { icon: Keyboard, name: "Keyboard" },
    MOUSE: { icon: Mouse, name: "Mouse" },
    FAN: { icon: Fan, name: "Fan" },
    LIGHT: { icon: Lightbulb, name: "Light" },
    WIFI_ROUTER: { icon: WifiIcon, name: "Wi-Fi Router" },
    AC: { icon: AirVent, name: "Air Conditioner" },
  };

  const handleBarcodeDetected = (data) => {
    if (!data || !data.barcode || data.error) {
      setNotFound(true);
      setSelectedProduct(null);
    } else {
      setSelectedProduct(data);
      setNotFound(false);
    }
    setShowScanner(false);
  };

  const handleBarcodeSearch = (productData) => {
    if (productData) {
      setSelectedProduct(productData);
      setNotFound(false);
    } else {
      setNotFound(true);
      setSelectedProduct(null);
    }
  };

  return (
    <main className="flex-grow overflow-x-hidden relative mt-4">
      <section className="min-h-[80vh] w-full relative">
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/40 to-charcoal z-0"></div>
        <div className="container mx-auto px-4 sm:px-6 py-24 relative z-10">
          <div className="flex flex-col items-center justify-center text-center">
            <motion.h1 initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-orbitron font-bold mb-6 glow-text">
              ETRACK <span className="text-neon-green">SYSTEM</span>
            </motion.h1>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-lg sm:text-sm font-medium text-white md:text-xl mb-4 max-w-3xl mx-auto">
              Advanced IoT monitoring system for electronic devices across campus
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex flex-wrap justify-center gap-4 sm:gap-6 mb-4">
              {Object.entries(electronicItems).map(([key, { icon: Icon, name }]) => (
                <motion.div key={key} className="flex flex-col items-center p-2 sm:p-4 rounded-lg bg-charcoal/50 hover:bg-charcoal/80">
                  <Icon className="w-10 h-10 text-neon-green" />
                  <span className="text-xs sm:text-sm text-white mt-2">{name}</span>
                </motion.div>
              ))}
            </motion.div>
            <div className="flex gap-4 mb-4">
              <button onClick={() => setShowScanner(false)} className="px-4 py-2 rounded-lg bg-gradient-to-r from-cool-blue to-neon-green text-charcoal font-medium">Search Barcode</button>
              <button onClick={() => setShowScanner(true)} className="px-4 py-2 rounded-lg bg-gradient-to-r from-cool-blue to-neon-green text-charcoal font-medium">Scan Barcode</button>
            </div>
            {showScanner ? <StudentBarcodeScanner onBarcode={handleBarcodeDetected} /> : <StudentBarcodeSearch onSearch={handleBarcodeSearch} />}
            {notFound && <motion.p className="mt-4 text-red-500 font-medium text-center">Device not found.</motion.p>}
            {selectedProduct && !notFound ? <ProductCardModal product={selectedProduct} onClose={() => { setSelectedProduct(null); setNotFound(false); }} /> : null}
          </div>
        </div>
      </section>
    </main>
  );
};

