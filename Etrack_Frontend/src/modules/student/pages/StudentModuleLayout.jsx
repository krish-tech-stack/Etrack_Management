import React from "react";
import { Outlet } from "react-router-dom";
import StudentHeader from "../components/StudentHeader";
import StudentFooter from "../components/StudentFooter";
import "../styles/student-theme.css";

export const StudentModuleLayout = () => {
  return (
    <div className="student-theme min-h-screen bg-charcoal text-white">
      <StudentHeader />
      <div className="pt-16">
        <Outlet />
      </div>
      <StudentFooter />
    </div>
  );
};

