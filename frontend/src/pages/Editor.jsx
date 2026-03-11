import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useCampaign } from "../Context/CampaignContext";
import { v4 as uuid } from "uuid";
import CampaignLayout from "../layouts/CampaignLayout";
import React from "react";
import axios from "axios";
import { Sparkles, Loader2, Send } from "lucide-react";
import { AppUrl } from "./Login";

const Editor = () => {
  const { campaign, setCampaign } = useCampaign();
  const navigate = useNavigate();

  const createFirstBlock = () => {
    if (campaign.content) {
      return [{
        id: uuid(),
        type: "text",
        data: { text: campaign.content, size: 16, color: "#111827", align: "left", bold: false, italic: false, underline: false }
      }];
    }
    return [{
      id: uuid(),
      type: "text",
      data: { text: "Hello! This is your message...", size: 16, color: "#111827", align: "left", bold: false, italic: false, underline: false }
    }];
  };

  const [blocks, setBlocks] = useState([]);

  useEffect(() => {
    if (campaign.blocks && campaign.blocks.length > 0) {
      setBlocks(campaign.blocks);
    } else {
      setBlocks(createFirstBlock());
    }
  }, []);

  useEffect(() => {
    setCampaign({ ...campaign, blocks });
  }, [blocks]);

  const addBlock = (type) => {
    const block = { id: uuid(), type, data: getDefault(type) };
    setBlocks((prev) => [...prev, block]);
  };

  const getDefault = (type) => {
    switch (type) {
      case "text": return { text: "Write something...", size: 16, color: "#1c1917", align: "left", bold: false, italic: false, underline: false };
      case "image": return { url: "https://picsum.photos/seed/default/600/300", width: 100, radius: 8 };
      case "button": return { text: "Contact Us", link: "#", bg: "#0f9d8e", color: "#ffffff", radius: 8 };
      case "divider": return { height: 1, color: "#e5e7eb" };
      default: return {};
    }
  };

  const update = (id, data) => {
    setBlocks((prev) => prev.map((b) => (b.id === id ? { ...b, data } : b)));
  };

  const remove = (id) => {
    setBlocks((prev) => prev.filter((b) => b.id !== id));
  };

  const [aiPrompt, setAiPrompt] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [isAIModalOpen, setIsAIModalOpen] = useState(false);

  const handleAIGenerate = async () => {
    if (!aiPrompt) return;
    setIsGenerating(true);
    try {
      const { data } = await axios.post(`${AppUrl}/ai/generate`, { prompt: aiPrompt }, { withCredentials: true });
      if (data.success) {
        setBlocks(data.blocks);
        setIsAIModalOpen(false);
        setAiPrompt("");
      }
    } catch (error) {
      console.error("AI Generation failed", error);
    } finally { setIsGenerating(false); }
  };

  return (
    <CampaignLayout>
      <div className="py-10 space-y-6">
        <h1 className="text-3xl font-bold text-foreground">Message Designer 🚀</h1>
        
        <div className="grid lg:grid-cols-2 gap-8">
          <div className="bg-card p-6 rounded-2xl border border-border shadow-xl space-y-6">
            <div className="flex flex-wrap gap-2">
              <Tool onClick={() => addBlock("text")}>📝 Text</Tool>
              <Tool onClick={() => addBlock("image")}>🖼 Image</Tool>
              <Tool onClick={() => addBlock("button")}>🔘 Button</Tool>
              <Tool onClick={() => addBlock("divider")}>➖ Divider</Tool>
              <button onClick={() => setIsAIModalOpen(true)} className="px-4 py-2 bg-gradient-to-r from-primary to-accent text-white rounded-lg flex items-center gap-2 font-bold shadow-lg shadow-primary/20 hover:scale-[1.02] transition-all">
                <Sparkles size={16} /> Magic AI
              </button>
            </div>

            <div className="space-y-4">
              {blocks.map((b) => (
                <div key={b.id} className="border border-border p-4 rounded-xl bg-background shadow-sm">
                  <BlockControl block={b} update={update} remove={remove} />
                </div>
              ))}
            </div>

            <button onClick={() => navigate("/campaign/preview")} className="w-full bg-primary text-primary-foreground py-4 rounded-xl font-bold shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all">
              Save & Preview →
            </button>
          </div>

          <div className="bg-card p-8 rounded-2xl border border-border shadow-xl h-fit sticky top-24">
            <h3 className="text-center font-bold mb-6 text-muted-foreground uppercase tracking-widest text-xs">WhatsApp Preview</h3>
            <WhatsAppPreview blocks={blocks} />
          </div>
        </div>

        {isAIModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm p-4">
            <div className="bg-card w-full max-w-md rounded-2xl border border-border shadow-2xl overflow-hidden animate-in zoom-in duration-300">
               <div className="p-6 space-y-4">
                  <div className="flex items-center gap-3">
                    <Sparkles className="text-primary" />
                    <h3 className="text-xl font-bold text-foreground">Magic AI Writer</h3>
                  </div>
                  <textarea value={aiPrompt} onChange={(e) => setAiPrompt(e.target.value)} placeholder="e.g. A festive greeting for Diwali, inviting customers to our store..." className="w-full h-32 p-4 bg-background border border-border rounded-xl focus:ring-2 focus:ring-primary outline-none transition-all resize-none text-foreground" />
                  <div className="flex gap-3 pt-2">
                    <button onClick={() => setIsAIModalOpen(false)} className="flex-1 py-3 border border-border rounded-xl font-bold hover:bg-accent transition-all">Cancel</button>
                    <button onClick={handleAIGenerate} disabled={isGenerating || !aiPrompt} className="flex-2 bg-primary text-primary-foreground py-3 px-6 rounded-xl font-bold hover:scale-[1.02] disabled:opacity-50 transition-all flex items-center justify-center gap-2 shadow-lg shadow-primary/20">
                      {isGenerating ? <Loader2 className="animate-spin" size={18} /> : <Sparkles size={18} />}
                      {isGenerating ? "Generating..." : "Apply AI"}
                    </button>
                  </div>
               </div>
            </div>
          </div>
        )}
      </div>
    </CampaignLayout>
  );
};

const Tool = ({ children, onClick }) => (
  <button onClick={onClick} className="px-4 py-2 border border-border rounded-lg bg-background text-foreground hover:bg-accent font-medium shadow-sm transition-all">{children}</button>
);

const BlockControl = ({ block, update, remove }) => {
  const d = block.data;
  return (
    <div className="space-y-3">
      <div className="flex justify-between items-center group">
        <span className="text-xs font-bold uppercase text-muted-foreground tracking-widest">{block.type}</span>
        <button onClick={() => remove(block.id)} className="text-destructive opacity-0 group-hover:opacity-100 transition-opacity">✕</button>
      </div>

      {block.type === "text" && (
        <div className="space-y-2">
          <textarea value={d.text} onChange={(e) => update(block.id, { ...d, text: e.target.value })} className="w-full bg-background border border-border p-2 rounded-lg text-sm focus:ring-1 focus:ring-primary outline-none" rows={3} />
          <div className="flex gap-2">
             <input type="color" value={d.color} onChange={(e) => update(block.id, { ...d, color: e.target.value })} className="w-8 h-8 rounded cursor-pointer" />
             <select value={d.align} onChange={(e) => update(block.id, { ...d, align: e.target.value })} className="bg-background border border-border text-xs rounded px-2">
                <option value="left">Left</option>
                <option value="center">Center</option>
             </select>
             <button onClick={() => update(block.id, { ...d, bold: !d.bold })} className={`w-8 h-8 rounded border ${d.bold ? "bg-primary text-white" : "border-border"}`}>B</button>
          </div>
        </div>
      )}

      {block.type === "image" && (
        <div className="space-y-2">
          <input
            value={d.url}
            onChange={(e) => update(block.id, { ...d, url: e.target.value })}
            className="w-full bg-background border border-border p-2 rounded-lg text-sm"
            placeholder="Image URL (https://...)"
          />
          {d.url && (
            <div className="rounded-lg overflow-hidden border border-border bg-muted max-h-40">
              <img
                src={d.url}
                alt="preview"
                className="w-full h-40 object-cover"
                onError={(e) => {
                  e.target.src = "https://picsum.photos/seed/placeholder/600/300";
                }}
              />
            </div>
          )}
        </div>
      )}

      {block.type === "button" && (
        <div className="grid grid-cols-2 gap-2">
          <input value={d.text} onChange={(e) => update(block.id, { ...d, text: e.target.value })} className="bg-background border border-border p-2 rounded-lg text-sm" placeholder="Label" />
          <input value={d.link} onChange={(e) => update(block.id, { ...d, link: e.target.value })} className="bg-background border border-border p-2 rounded-lg text-sm" placeholder="URL" />
        </div>
      )}
    </div>
  );
};

const WhatsAppPreview = ({ blocks }) => (
  <div className="bg-[#e5ddd5] w-[320px] mx-auto rounded-3xl overflow-hidden shadow-2xl border-[6px] border-zinc-800">
    <div className="bg-[#075e54] text-white p-3 flex items-center gap-2">
      <div className="w-8 h-8 bg-zinc-400 rounded-full" />
      <span className="font-bold text-sm">Business Chat</span>
    </div>
    <div className="p-3 space-y-3 min-h-[400px] overflow-y-auto">
      <div className="bg-white rounded-lg p-3 shadow-sm relative text-zinc-800 max-w-[90%]">
        {blocks.map((b) => {
          const d = b.data;
          return (
            <div key={b.id} className="mb-2 last:mb-0">
              {b.type === "text" && <p style={{ color: d.color, textAlign: d.align, fontWeight: d.bold ? "bold" : "normal" }} className="text-sm whitespace-pre-wrap">{d.text}</p>}
              {b.type === "image" && (
                <img
                  src={d.url}
                  className="w-full rounded mb-1"
                  alt=""
                  onError={(e) => {
                    e.target.src = "https://picsum.photos/seed/fallback/400/200";
                  }}
                />
              )}
              {b.type === "button" && <div className="mt-2 flex justify-center"><div className="bg-[#0f9d8e] text-white px-4 py-1.5 rounded-full text-xs font-bold shadow-sm">{d.text}</div></div>}
              {b.type === "divider" && <hr style={{ borderColor: d.color }} className="my-2" />}
            </div>
          );
        })}
        <div className="text-[10px] text-zinc-400 text-right mt-1">12:45 PM</div>
      </div>
    </div>
  </div>
);

export default Editor;
