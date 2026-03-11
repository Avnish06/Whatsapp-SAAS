import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCampaign } from "../Context/CampaignContext";
import { frontendTemplates } from "../data/templateData";
import {
  Zap, Sparkles, Search, ArrowRight, LayoutGrid, Megaphone,
  Newspaper, Bell, Star, GraduationCap, HeartPulse, Home, Landmark,
  Plus, X
} from "lucide-react";

/* ── Category config ─────────────────────────────────────── */
const CATEGORIES = [
  { name: "All",         icon: LayoutGrid,    color: "from-gray-500 to-gray-700",        ring: "ring-gray-400/40",   text: "text-gray-400"  },
  { name: "Marketing",   icon: Megaphone,     color: "from-green-500 to-emerald-600",    ring: "ring-green-400/40",  text: "text-green-400" },
  { name: "Newsletter",  icon: Newspaper,     color: "from-blue-500 to-indigo-600",      ring: "ring-blue-400/40",   text: "text-blue-400"  },
  { name: "Alerts",      icon: Bell,          color: "from-red-500 to-rose-600",         ring: "ring-red-400/40",    text: "text-red-400"   },
  { name: "Festive",     icon: Star,          color: "from-amber-500 to-orange-500",     ring: "ring-amber-400/40",  text: "text-amber-400" },
  { name: "Education",   icon: GraduationCap, color: "from-sky-500 to-cyan-600",         ring: "ring-sky-400/40",    text: "text-sky-400"   },
  { name: "Health",      icon: HeartPulse,    color: "from-teal-500 to-green-600",       ring: "ring-teal-400/40",   text: "text-teal-400"  },
  { name: "Real Estate", icon: Home,          color: "from-violet-500 to-purple-600",    ring: "ring-violet-400/40", text: "text-violet-400"},
  { name: "Finance",     icon: Landmark,      color: "from-yellow-500 to-amber-600",     ring: "ring-yellow-400/40", text: "text-yellow-400"},
];

const CATEGORY_BADGE = {
  Marketing:   "bg-green-500/15  text-green-400  border-green-400/30",
  Newsletter:  "bg-blue-500/15   text-blue-400   border-blue-400/30",
  Alerts:      "bg-red-500/15    text-red-400    border-red-400/30",
  Festive:     "bg-amber-500/15  text-amber-400  border-amber-400/30",
  Education:   "bg-sky-500/15    text-sky-400    border-sky-400/30",
  Health:      "bg-teal-500/15   text-teal-400   border-teal-400/30",
  "Real Estate":"bg-violet-500/15 text-violet-400 border-violet-400/30",
  Finance:     "bg-yellow-500/15 text-yellow-400 border-yellow-400/30",
};

export default function TemplateLibrary() {
  const navigate = useNavigate();
  const { setCampaign } = useCampaign();
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [hoveredId, setHoveredId] = useState(null);

  const filteredTemplates = frontendTemplates.filter((template) => {
    const matchesCategory = selectedCategory === "All" || template.category === selectedCategory;
    const matchesSearch =
      template.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      template.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      template.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleSelectTemplate = (template) => {
    setCampaign((prev) => ({
      ...prev,
      templateId: template.id,
      templateName: template.name,
      subject: template.name,
      blocks: template.blocks,
    }));
    navigate("/campaign/editor");
  };

  const cat = CATEGORIES.find((c) => c.name === selectedCategory) || CATEGORIES[0];

  return (
    <div className="flex h-screen bg-background overflow-hidden">

      {/* ── Sidebar ──────────────────────────────────────────────────── */}
      <aside className="w-72 bg-card border-r border-border flex flex-col shadow-xl">
        {/* Logo */}
        <div className="h-20 flex items-center px-7 border-b border-border gap-3 shrink-0">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-green-400 to-emerald-600 flex items-center justify-center shadow-lg shadow-green-500/20">
            <Zap size={18} className="text-white" />
          </div>
          <div>
            <p className="font-bold text-base text-foreground leading-none">Template Studio</p>
            <p className="text-[11px] text-muted-foreground mt-0.5">{frontendTemplates.length} templates</p>
          </div>
        </div>

        {/* Categories */}
        <div className="flex-1 overflow-y-auto py-5 px-4 space-y-1">
          <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground px-2 mb-3">Categories</p>
          {CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            const count = cat.name === "All"
              ? frontendTemplates.length
              : frontendTemplates.filter((t) => t.category === cat.name).length;
            const isActive = selectedCategory === cat.name;
            return (
              <button
                key={cat.name}
                onClick={() => setSelectedCategory(cat.name)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${
                  isActive
                    ? `bg-gradient-to-r ${cat.color} text-white shadow-md`
                    : "text-muted-foreground hover:bg-accent hover:text-foreground"
                }`}
              >
                <div className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${isActive ? "bg-white/20" : "bg-muted"}`}>
                  <Icon size={14} />
                </div>
                <span className="flex-1 text-left">{cat.name}</span>
                <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${isActive ? "bg-white/20" : "bg-muted"}`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Bottom actions */}
        <div className="p-5 border-t border-border space-y-2 shrink-0">
          <button
            onClick={() => navigate("/campaign/editor")}
            className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-gradient-to-r from-green-500 to-emerald-600 text-white text-sm font-bold shadow-lg shadow-green-500/20 hover:opacity-90 active:scale-95 transition-all"
          >
            <Plus size={15} />
            Blank Canvas
          </button>
          <button
            onClick={() => navigate("/")}
            className="w-full text-sm text-muted-foreground hover:text-foreground transition-colors py-1"
          >
            ← Back Home
          </button>
        </div>
      </aside>

      {/* ── Main ─────────────────────────────────────────────────────── */}
      <main className="flex-1 flex flex-col min-w-0">

        {/* Header */}
        <header className="h-20 border-b border-border flex items-center justify-between px-8 bg-card/50 backdrop-blur-sm shrink-0">
          <div className="flex items-center gap-3">
            <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${cat.color} flex items-center justify-center shadow-md`}>
              {(() => { const Icon = cat.icon; return <Icon size={17} className="text-white" />; })()}
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground leading-none">{selectedCategory === "All" ? "All Templates" : selectedCategory}</h1>
              <p className="text-xs text-muted-foreground mt-0.5">{filteredTemplates.length} templates found</p>
            </div>
          </div>

          {/* Search */}
          <div className="relative w-72">
            <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search templates..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-9 py-2.5 bg-background border border-border rounded-xl text-sm focus:ring-2 focus:ring-green-500/30 focus:border-green-500/50 outline-none transition-all"
            />
            {searchQuery && (
              <button onClick={() => setSearchQuery("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                <X size={14} />
              </button>
            )}
          </div>
        </header>

        {/* Grid */}
        <div className="flex-1 overflow-y-auto">
          {filteredTemplates.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center gap-4 p-8">
              <div className="w-20 h-20 rounded-3xl bg-muted flex items-center justify-center">
                <Sparkles size={32} className="text-muted-foreground" />
              </div>
              <div>
                <p className="text-lg font-bold text-foreground">No templates found</p>
                <p className="text-sm text-muted-foreground mt-1">Try a different search or category</p>
              </div>
              <button onClick={() => { setSearchQuery(""); setSelectedCategory("All"); }} className="text-sm text-green-500 hover:underline">
                Clear filters
              </button>
            </div>
          ) : (
            <div className="p-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredTemplates.map((template) => (
                <div
                  key={template.id}
                  onClick={() => handleSelectTemplate(template)}
                  onMouseEnter={() => setHoveredId(template.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  className="group relative bg-card border border-border rounded-3xl overflow-hidden cursor-pointer transition-all duration-300 hover:shadow-2xl hover:shadow-black/20 hover:-translate-y-1.5 hover:border-border/80"
                >
                  {/* Image */}
                  <div className="aspect-[16/10] relative overflow-hidden">
                    <img
                      src={template.image}
                      alt={template.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    {/* Dark overlay on hover */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                    {/* Use Template CTA */}
                    <div className={`absolute inset-0 flex items-center justify-center transition-all duration-300 ${hoveredId === template.id ? "opacity-100" : "opacity-0"}`}>
                      <div className="flex items-center gap-2 bg-white text-black text-xs font-black px-5 py-2.5 rounded-full shadow-2xl scale-95 group-hover:scale-100 transition-transform duration-300">
                        Use Template
                        <ArrowRight size={13} />
                      </div>
                    </div>

                    {/* Category badge */}
                    <div className={`absolute top-3 left-3 text-[10px] font-bold px-2.5 py-1 rounded-full border backdrop-blur-md ${CATEGORY_BADGE[template.category] || "bg-white/10 text-white border-white/20"}`}>
                      {template.category}
                    </div>
                  </div>

                  {/* Info */}
                  <div className="p-4">
                    <h3 className="font-bold text-base mb-1 text-foreground group-hover:text-green-500 transition-colors duration-200 leading-snug">
                      {template.name}
                    </h3>
                    <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                      {template.description}
                    </p>

                    {/* Footer: blocks count */}
                    <div className="mt-3 pt-3 border-t border-border/50 flex items-center justify-between">
                      <span className="text-[10px] text-muted-foreground">
                        {template.blocks.length} block{template.blocks.length !== 1 ? "s" : ""}
                      </span>
                      <span className="text-[10px] font-bold text-green-500 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        Open editor <ArrowRight size={10} />
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
