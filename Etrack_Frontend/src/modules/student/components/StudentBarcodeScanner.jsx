import React, { useRef, useState, useCallback } from "react";
import { BrowserMultiFormatReader } from "@zxing/browser";
import { fetchDeviceByBarcode } from "../services/studentApi";

export default function StudentBarcodeScanner({ onBarcode }) {
  const videoRef = useRef(null);
  const codeReaderRef = useRef(null);
  const [scanning, setScanning] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const stopScanner = useCallback(() => {
    if (codeReaderRef.current?.reset) {
      try {
        codeReaderRef.current.reset();
      } catch (_err) {}
    }
    setScanning(false);
  }, []);

  const startScanner = useCallback(async () => {
    setErrorMessage("");
    if (scanning) return;
    const codeReader = new BrowserMultiFormatReader();
    codeReaderRef.current = codeReader;
    setScanning(true);
    try {
      await codeReader.decodeFromConstraints(
        { video: { facingMode: { ideal: "environment" } }, audio: false },
        videoRef.current,
        async (result, err) => {
          if (result) {
            const scannedCode = result.getText().trim();
            try {
              const deviceData = await fetchDeviceByBarcode(scannedCode);
              if (!deviceData?.device) {
                setErrorMessage("Device not found.");
                onBarcode({ barcode: scannedCode, error: "Device not found" });
              } else {
                onBarcode({
                  barcode: scannedCode,
                  name: deviceData.device.deviceName || "Unknown Device",
                  model: deviceData.device.deviceModel || "Unknown Model",
                  status: deviceData.device.deviceStatus || "unknown",
                  location: {
                    floor: { name: deviceData.floorName || "Unknown Floor" },
                    hall: { name: deviceData.wingName || "Unknown Hall" },
                    room: { name: deviceData.roomName || "Unknown Room" },
                  },
                });
              }
            } catch (_e) {
              setErrorMessage("Failed to fetch device data.");
            }
            stopScanner();
          }
          if (err && err.name !== "NotFoundException") {
            setErrorMessage("Scanning error. Please try again.");
            stopScanner();
          }
        }
      );
    } catch (_error) {
      setErrorMessage("Error accessing camera.");
      stopScanner();
    }
  }, [scanning, onBarcode, stopScanner]);

  return (
    <div className="text-center">
      <button onClick={scanning ? stopScanner : startScanner} className="bg-neon-green text-black px-4 py-2 rounded mb-2 hover:bg-green-400">
        {scanning ? "Stop Scan" : "Start Scan"}
      </button>
      {errorMessage && <p className="text-red-500 mt-2">{errorMessage}</p>}
      <div style={{ marginTop: 10 }}>
        <video ref={videoRef} style={{ width: "300px", height: "200px", border: "1px solid #ccc" }} muted playsInline autoPlay />
      </div>
    </div>
  );
}

