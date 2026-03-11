import { useEffect, useState } from "react";
import axios from "axios";
import { AppUrl } from "./Login";
import { useNavigate } from "react-router-dom";

const Campaign = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("create");
  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (activeTab === "history") fetchCampaigns();
  }, [activeTab]);

  const fetchCampaigns = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get(`${AppUrl}/campaign`, { withCredentials: true });
      setCampaigns(data);
    } catch (err) {
      console.error("Fetch campaign error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-28 px-6 min-h-screen bg-background text-foreground">
      <h1 className="text-3xl font-bold mb-8 text-center text-foreground">Campaign Dashboard</h1>
      <div className="flex justify-center gap-4 mb-10">
        <button
          onClick={() => setActiveTab("create")}
          className={`px-6 py-2 rounded-lg font-medium transition ${activeTab === "create" ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20" : "bg-card border border-border text-muted-foreground hover:text-foreground hover:bg-muted"}`}
        >
          + Create Campaign
        </button>
        <button
          onClick={() => setActiveTab("history")}
          className={`px-6 py-2 rounded-lg font-medium transition ${activeTab === "history" ? "bg-primary text-white shadow-lg shadow-primary/20" : "bg-card border border-border text-muted-foreground hover:text-foreground hover:bg-muted"}`}
        >
          📂 My Campaigns
        </button>
      </div>

      {activeTab === "create" && (
        <div className="flex justify-center">
          <div className="bg-card border border-border p-8 rounded-xl shadow-xl max-w-xl w-full text-center space-y-5 backdrop-blur-sm">
            <h2 className="text-xl font-bold text-foreground">Start a New WhatsApp Campaign 🚀</h2>
            <p className="text-muted-foreground">Create a new message sequence step by step.</p>
            <button
              onClick={() => navigate("/campaign/new")}
              className="w-full bg-primary text-primary-foreground py-3.5 rounded-xl hover:opacity-95 transition-all font-bold shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-[0.98]"
            >
              Start New Campaign
            </button>
          </div>
        </div>
      )}

      {activeTab === "history" && (
        <div className="flex justify-center">
          <div className="bg-card border border-border p-6 rounded-xl shadow-xl max-w-4xl w-full overflow-x-auto">
            <h2 className="text-xl font-bold mb-4 text-foreground">Campaign History 📊</h2>
            {loading ? <p className="text-center text-muted-foreground">Loading...</p> : 
             campaigns.length === 0 ? <p className="text-center text-muted-foreground">No campaigns found.</p> : (
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border text-muted-foreground text-left">
                    <th className="py-3 px-4">Name</th>
                    <th className="px-4">Type</th>
                    <th className="px-4">Date</th>
                    <th className="px-4">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {campaigns.map((c) => (
                    <tr key={c._id} className="border-b">
                      <td className="py-4 px-4 font-medium text-foreground">{c.campaignName}</td>
                      <td className="px-4 text-muted-foreground">{c.campaignType}</td>
                      <td className="px-4 text-muted-foreground">{new Date(c.createdAt).toLocaleDateString()}</td>
                      <td className="px-4">
                        <span className={`px-3 py-1 text-[11px] font-bold uppercase tracking-wider rounded-full ${c.status === "sent" ? "bg-primary/20 text-primary border border-primary/20" : "bg-warning/20 text-warning border border-warning/20"}`}>
                          {c.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Campaign;
