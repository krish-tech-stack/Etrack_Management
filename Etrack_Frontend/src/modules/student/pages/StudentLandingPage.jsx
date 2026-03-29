import React from "react";
import { StudentHero } from "../components/StudentHero";
import { StudentAbout } from "../components/StudentAbout";
import { StudentFeatures } from "../components/StudentFeatures";
import { StudentDeviceShowcase } from "../components/StudentDeviceShowcase";
import { StudentStatsSection } from "../components/StudentStatsSection";

export const StudentLandingPage = () => {
  return (
    <>
      <StudentHero />
      <StudentAbout />
      <StudentFeatures />
      <StudentDeviceShowcase />
      <StudentStatsSection />
    </>
  );
};

