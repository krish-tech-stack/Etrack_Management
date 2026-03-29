import React, { useState } from "react";
import { Search } from "lucide-react";
import { fetchDeviceByBarcode } from "../services/studentApi";

export const StudentDeviceLookup = ({ onDeviceFound }) => {
  const [barcode, setBarcode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = async () => {
    if (!barcode.trim()) {
      setError("Enter barcode to search.");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const data = await fetchDeviceByBarcode(barcode.trim());
      if (!data?.device) {
        setError("Device not found.");
        onDeviceFound(null);
      } else {
        onDeviceFound({
          barcode: barcode.trim(),
          name: data.device.deviceName || "Unknown",
          model: data.device.deviceModel || "Unknown",
          status: data.device.deviceStatus || "unknown",
          location: {
            floor: data.floorName || "Unknown",
            wing: data.wingName || "Unknown",
            room: data.roomName || "Unknown",
          },
        });
      }
    } catch (err) {
      setError(err?.response?.data?.message || "Unable to fetch device.");
      onDeviceFound(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full">
      <div className="flex w-full gap-2">
        <input
          type="text"
          value={barcode}
          onChange={(e) => setBarcode(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          placeholder="Enter device barcode"
          className="w-full px-4 py-2 rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800"
        />
        <button
          type="button"
          onClick={handleSearch}
          disabled={loading}
          className="px-4 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-60"
        >
          <Search className="h-4 w-4" />
        </button>
      </div>
      {error ? <p className="text-sm text-red-500 mt-2">{error}</p> : null}
    </div>
  );
};

