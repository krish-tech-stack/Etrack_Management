import React, { useState } from "react";
import { toast } from "react-toastify";
import { StudentDeviceLookup } from "../components/StudentDeviceLookup";
import { createComplaint } from "../services/studentApi";
import "../styles/student.css";

export const StudentRaiseComplaintPage = () => {
  const [device, setDevice] = useState(null);
  const [issueText, setIssueText] = useState("");
  const [status, setStatus] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (!device?.barcode) {
      toast.error("Search and select a device first.");
      return;
    }
    if (!status) {
      toast.error("Select reported status.");
      return;
    }
    if (!issueText.trim()) {
      toast.error("Describe the issue.");
      return;
    }

    const payload = {
      deviceBarcode: device.barcode,
      deviceName: device.name,
      deviceStatus: status,
      description: issueText,
      deviceModel: device.model,
    };

    try {
      setSubmitting(true);
      await createComplaint(payload);
      toast.success("Complaint submitted successfully.");
      setIssueText("");
      setStatus("");
    } catch (err) {
      toast.error(
        err?.response?.data?.message || "Failed to submit complaint."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="student-module max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Raise Complaint
        </h1>
        <p className="text-gray-600 dark:text-gray-300">
          Report device issues for your assigned area. You must be signed in (e.g. floor incharge) to use this page.
        </p>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-5 space-y-4">
        <h2 className="font-semibold">1) Find Device</h2>
        <StudentDeviceLookup onDeviceFound={setDevice} />
        {device ? (
          <div className="text-sm text-gray-700 dark:text-gray-200 mt-2">
            <p>
              <strong>Device:</strong> {device.name} ({device.model})
            </p>
            <p>
              <strong>Location:</strong> {device.location.floor} /{" "}
              {device.location.wing} / {device.location.room}
            </p>
          </div>
        ) : null}
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-5 space-y-4">
        <h2 className="font-semibold">2) Report Issue</h2>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="w-full px-3 py-2 rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900"
        >
          <option value="">Select Status</option>
          <option value="working">Working</option>
          <option value="not-working">Not Working</option>
        </select>
        <textarea
          value={issueText}
          onChange={(e) => setIssueText(e.target.value)}
          rows={4}
          placeholder="Describe the issue..."
          className="w-full px-3 py-2 rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900"
        />
        <button
          type="button"
          onClick={handleSubmit}
          disabled={submitting}
          className="px-4 py-2 rounded-md bg-green-600 text-white hover:bg-green-700 disabled:opacity-60"
        >
          {submitting ? "Submitting..." : "Submit Complaint"}
        </button>
      </div>
    </div>
  );
};

