import { useCampaign } from "../Context/CampaignContext";
import { useNavigate } from "react-router-dom";
import CampaignLayout from "../layouts/CampaignLayout";

const SelectType = () => {
  const navigate = useNavigate();
  const { campaign, setCampaign } = useCampaign();

  const handleMethodSelect = (method) => {
    if (!campaign.type) {
      alert("Please select campaign type first");
      return;
    }
    setCampaign({ ...campaign, creationMethod: method });
    if (method === "template") {
      navigate("/campaign/templates");
    } else {
      navigate("/campaign/write");
    }
  };

  return (
    <CampaignLayout>
      <div className="flex justify-center py-10">
        <div className="bg-card max-w-3xl w-full p-10 rounded-2xl border border-border shadow-2xl space-y-8 backdrop-blur-sm">
          <h2 className="text-2xl font-bold text-center text-foreground">Select Campaign Type 📱</h2>

          <select
            value={campaign.type || ""}
            onChange={(e) => setCampaign({ ...campaign, type: e.target.value })}
            className="w-full bg-background border border-border p-4 rounded-xl text-foreground focus:ring-2 focus:ring-primary/50 outline-none transition-all cursor-pointer"
          >
            <option value="">-- Select Type --</option>
            <option value="Marketing">Marketing</option>
            <option value="Promotional">Promotional</option>
            <option value="Alerts">Alerts</option>
            <option value="Updates">Updates</option>
          </select>

          {campaign.type && (
            <div className="grid md:grid-cols-2 gap-6 pt-4">
              <div onClick={() => handleMethodSelect("template")} className="group border border-border rounded-2xl p-10 text-center cursor-pointer hover:border-primary/50 hover:bg-primary/5 transition-all shadow-sm hover:shadow-lg shadow-primary/5">
                <div className="text-5xl mb-6 group-hover:scale-110 transition-transform">📚</div>
                <h3 className="text-lg font-bold mb-2 text-foreground">Select Template</h3>
                <p className="text-sm text-muted-foreground">Choose from our WhatsApp library</p>
              </div>
              <div onClick={() => handleMethodSelect("custom")} className="group border border-border rounded-2xl p-10 text-center cursor-pointer hover:border-primary/50 hover:bg-primary/5 transition-all shadow-sm hover:shadow-lg shadow-primary/5">
                <div className="text-5xl mb-6 group-hover:scale-110 transition-transform">🎨</div>
                <h3 className="text-lg font-bold mb-2 text-foreground">Build Custom</h3>
                <p className="text-sm text-muted-foreground">Compose a message from scratch</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </CampaignLayout>
  );
};

export default SelectType;
