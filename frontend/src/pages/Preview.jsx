import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCampaign } from "../Context/CampaignContext";
import CampaignLayout from "../layouts/CampaignLayout";
import axios from "axios";
import { AppUrl } from "./Login";
import { toast } from "react-toastify";

const Preview = () => {
  const navigate = useNavigate();
  const { campaign, setCampaign } = useCampaign();
  const [loading, setLoading] = useState(false);
  
  const handleSend = async () => {
    if (!campaign.blocks?.length || campaign.contacts.length === 0) {
      toast.error("Campaign is incomplete (missing content or contacts) ❌");
      return;
    }
          
    try {
      setLoading(true);
      await axios.post(`${AppUrl}/campaign/send`, {
        name: campaign.name,
        subject: campaign.subject,
        contacts: campaign.contacts,
        blocks: campaign.blocks
      }, { withCredentials: true });
      
      toast.success("Campaign Sent Successfully 🚀");
      setCampaign({
        name: "",
        contacts: [],
        type: "",
        subject: "",
        content: "",
        blocks: [],
      });
      navigate("/dashboard");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to send campaign");
    } finally { 
      setLoading(false);
    }
  };

  return (
    <CampaignLayout>
      <div className="py-10 space-y-8">
        <h1 className="text-3xl font-bold text-foreground">Final Review 📱</h1>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
             <div className="bg-card p-6 rounded-2xl border border-border shadow-xl space-y-4">
                <h3 className="font-bold text-lg border-b border-border pb-2">Campaign Details</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-muted-foreground uppercase font-bold tracking-widest">Name</p>
                    <p className="font-medium">{campaign.name}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase font-bold tracking-widest">Type</p>
                    <p className="font-medium">{campaign.type}</p>
                  </div>
                  <div className="col-span-2">
                    <p className="text-xs text-muted-foreground uppercase font-bold tracking-widest">Recipients</p>
                    <p className="font-medium">{campaign.contacts.length} Phone Numbers</p>
                  </div>
                </div>
             </div>

             <div className="bg-card p-6 rounded-2xl border border-border shadow-xl flex justify-between items-center">
                <div>
                  <h3 className="font-bold text-lg">Ready to launch?</h3>
                  <p className="text-sm text-muted-foreground">Pulse check: review everything before hitting send.</p>
                </div>
                <div className="flex gap-4">
                  <button onClick={() => navigate("/campaign/editor")} className="px-6 py-2 border border-border rounded-xl font-bold hover:bg-muted text-muted-foreground hover:text-foreground transition-all">Edit Designer</button>
                  <button onClick={handleSend} disabled={loading} className="px-10 py-2 bg-primary text-primary-foreground rounded-xl font-bold shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50">
                    {loading ? "Sending..." : "Blast Now 🚀"}
                  </button>
                </div>
             </div>
          </div>

          <div className="bg-card p-8 rounded-2xl border border-border shadow-2xl flex flex-col items-center">
             <h3 className="text-center font-bold mb-6 text-muted-foreground uppercase tracking-widest text-xs">WhatsApp Preview</h3>
             <WhatsAppPreview blocks={campaign.blocks} />
          </div>
        </div>
      </div>
    </CampaignLayout>
  );
};

const WhatsAppPreview = ({ blocks }) => (
  <div className="bg-[#e5ddd5] w-[280px] rounded-2xl overflow-hidden shadow-2xl border-[4px] border-zinc-800">
    <div className="bg-[#075e54] text-white p-2 flex items-center gap-2">
      <div className="w-6 h-6 bg-zinc-400 rounded-full" />
      <span className="font-bold text-xs">Review Chat</span>
    </div>
    <div className="p-2 space-y-2 min-h-[350px]">
      <div className="bg-white rounded-lg p-2 shadow-sm relative text-zinc-800">
        {blocks?.map((b) => {
          const d = b.data;
          return (
            <div key={b.id} className="mb-2">
              {b.type === "text" && <p style={{ color: d.color, textAlign: d.align, fontWeight: d.bold ? "bold" : "normal" }} className="text-xs whitespace-pre-wrap">{d.text}</p>}
              {b.type === "image" && <img src={d.url} className="w-full rounded" alt="" />}
              {b.type === "button" && <div className="mt-2 flex justify-center"><div className="bg-[#0f9d8e] text-white px-3 py-1 rounded-full text-[10px] font-bold shadow-sm">{d.text}</div></div>}
              {b.type === "divider" && <hr style={{ borderColor: d.color }} className="my-1" />}
            </div>
          );
        })}
      </div>
    </div>
  </div>
);

export default Preview;
