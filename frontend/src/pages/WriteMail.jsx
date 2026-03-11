import { useCampaign } from "../Context/CampaignContext";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import CampaignLayout from "../layouts/CampaignLayout";

const WriteMessage = () => {
  const navigate = useNavigate();
  const { campaign, setCampaign } = useCampaign();

  const goToEditor = () => {
    if (!campaign.subject.trim()) {
      toast.error("Please enter a internal title/subject");
      return;
    }
    if (!campaign.content.trim()) {
      toast.error("Please write message content");
      return;
    }
    navigate("/campaign/editor");
  };

  return (
    <CampaignLayout>
      <div className="flex justify-center py-10">
        <div className="bg-card w-full max-w-2xl p-8 rounded-2xl border border-border shadow-2xl space-y-6 backdrop-blur-sm">
          <h2 className="text-2xl font-bold text-center text-foreground">Compose Message ✍️</h2>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1 text-muted-foreground">Internal reference name</label>
              <input
                type="text"
                placeholder="e.g. Summer Sale Announcement"
                value={campaign.subject}
                onChange={(e) => setCampaign({ ...campaign, subject: e.target.value })}
                className="w-full p-3 bg-background border border-border rounded-xl text-foreground focus:ring-2 focus:ring-primary/50 outline-none transition-all"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1 text-muted-foreground">Message Content</label>
              <textarea
                placeholder="Type your WhatsApp message here..."
                value={campaign.content}
                onChange={(e) => setCampaign({ ...campaign, content: e.target.value })}
                rows={8}
                className="w-full p-3 bg-background border border-border rounded-xl text-foreground focus:ring-2 focus:ring-primary/50 outline-none transition-all resize-none font-sans"
              />
            </div>

            <button
              onClick={goToEditor}
              className="w-full bg-primary text-primary-foreground py-4 rounded-xl font-bold hover:scale-[1.02] active:scale-[0.98] transition-all shadow-lg shadow-primary/20"
            >
              Design Message ✨
            </button>
          </div>
        </div>
      </div>
    </CampaignLayout>
  );
};

export default WriteMessage;
