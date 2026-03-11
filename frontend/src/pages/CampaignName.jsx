import React, { useState } from "react";
import { useCampaign } from "../Context/CampaignContext";
import { useNavigate } from "react-router-dom";
import CampaignLayout from "../layouts/CampaignLayout.jsx";

const CampaignName = () => {
  const { campaign, setCampaign, setSteps } = useCampaign();
  const navigate = useNavigate();
  const [error, setError] = useState("");

  const next = () => {
    if (!campaign.name.trim()) {
      setError("Please enter a campaign name");
      return;
    }
    setError("");
    setSteps((prev) => ({
      ...prev,
      name: true,
    }));
    navigate("/campaign/contacts");
  };

  return (
    <CampaignLayout>
      <div className="flex items-center justify-center py-10">
        <div className="bg-card border border-border p-10 rounded-2xl shadow-xl max-w-md w-full space-y-6 backdrop-blur-sm">
          <div className="space-y-2 text-center">
            <h2 className="text-2xl font-bold text-foreground tracking-tight">
              Create New Campaign
            </h2>
            <p className="text-sm text-muted-foreground">
              Give your campaign a meaningful name
            </p>
          </div>

          <div className="space-y-4">
            <input
              type="text"
              placeholder="e.g. Summer Promo 2024"
              value={campaign.name}
              onChange={(e) =>
                setCampaign({
                  ...campaign,
                  name: e.target.value,
                })
              }
              className="w-full bg-background border border-border p-4 rounded-xl text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all shadow-inner"
            />

            {error && (
              <p className="text-destructive text-xs font-medium pl-1 animate-pulse">
                {error}
              </p>
            )}

            <button
              onClick={next}
              className="w-full bg-primary text-primary-foreground py-4 rounded-xl font-bold shadow-lg shadow-primary/30 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2"
            >
              Continue
              <span className="text-lg">→</span>
            </button>
          </div>
        </div>
      </div>
    </CampaignLayout>
  );
};

export default CampaignName;
