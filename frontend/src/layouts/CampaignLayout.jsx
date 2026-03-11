import CampaignSteps from "../components/CampaignSteps";
import React from "react";

const CampaignLayout = ({ children }) => {
  return (
    <div className="pt-16 flex min-h-screen bg-background text-foreground">

      {/* LEFT SIDEBAR */}
      <CampaignSteps />

      {/* MAIN CONTENT */}
      <div className="flex-1 p-6 relative">
        <div className="bg-grid absolute inset-0 opacity-10 pointer-events-none" />
        <div className="relative z-10">
          {children}
        </div>
      </div>

    </div>
  );
};

export default CampaignLayout;
