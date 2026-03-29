import React from "react";
import { Link } from "react-router-dom";
import "../styles/student.css";

export const StudentHomePage = () => {
  return (
    <div className="student-module max-w-5xl mx-auto space-y-8">
      <section className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-8 text-center">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          Student Complaint Portal
        </h1>
        <p className="mt-3 text-gray-600 dark:text-gray-300">
          Report issues in campus devices quickly. No login required for
          complaints.
        </p>
        <div className="mt-6">
          <Link
            to="/student/raise"
            className="inline-flex px-5 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700"
          >
            Raise Complaint
          </Link>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4">
          <h3 className="font-semibold">Track Device Issues</h3>
          <p className="text-sm text-gray-600 dark:text-gray-300">
            Search by barcode and submit issue details with current status.
          </p>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4">
          <h3 className="font-semibold">Realtime Admin Alerts</h3>
          <p className="text-sm text-gray-600 dark:text-gray-300">
            Submitted complaints trigger backend events used by dashboard alerts.
          </p>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4">
          <h3 className="font-semibold">Email Notifications</h3>
          <p className="text-sm text-gray-600 dark:text-gray-300">
            Complaint creation uses existing report API, so backend mail flow is
            unchanged.
          </p>
        </div>
      </section>
    </div>
  );
};

