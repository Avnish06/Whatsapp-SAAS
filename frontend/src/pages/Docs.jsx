import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, BookOpen, MessageSquare, Zap, Shield, Code, ChevronRight } from "lucide-react";

const docSections = [
  {
    id: "getting-started",
    title: "Getting Started",
    icon: BookOpen,
    content: (
      <div className="space-y-6">
        <h2 className="text-3xl font-bold text-foreground">Getting Started</h2>
        <p className="text-muted-foreground text-lg">Welcome to the Hatbaliya WhatsApp SAAS platform documentation. This guide will help you set up your account and launch your first campaign.</p>
        
        <div className="bg-card border border-border rounded-xl p-6 space-y-4">
          <h3 className="text-xl font-semibold">1. Connect your WhatsApp Business API</h3>
          <p className="text-muted-foreground">Go to Settings &gt; WhatsApp API and enter your Meta Access Token and Phone Number ID.</p>
        </div>

        <div className="bg-card border border-border rounded-xl p-6 space-y-4">
          <h3 className="text-xl font-semibold">2. Create a Message Template</h3>
          <p className="text-muted-foreground">Navigate to Templates and create an approved WhatsApp template before sending bulk messages.</p>
        </div>

        <div className="bg-card border border-border rounded-xl p-6 space-y-4">
          <h3 className="text-xl font-semibold">3. Launch a Campaign</h3>
          <p className="text-muted-foreground">Go to Campaigns &gt; Create New, select your template, import contacts, and hit send!</p>
        </div>
      </div>
    )
  },
  {
    id: "api-reference",
    title: "API Reference",
    icon: Code,
    content: (
      <div className="space-y-6">
        <h2 className="text-3xl font-bold text-foreground">API Reference</h2>
        <p className="text-muted-foreground text-lg">Integrate Hatbaliya's powerful WhatsApp features directly into your own app.</p>
        
        <div className="bg-slate-950 border border-slate-800 rounded-xl p-6 overflow-x-auto">
          <pre className="text-green-400 text-sm">
            <code>
{`// Send a WhatsApp Message
POST https://api.hatbaliya.com/v1/messages

{
  "to": "+919876543210",
  "template_name": "welcome_alert",
  "language": "en"
}`}
            </code>
          </pre>
        </div>
      </div>
    )
  },
  {
    id: "templates",
    title: "Message Templates",
    icon: MessageSquare,
    content: (
      <div className="space-y-6">
        <h2 className="text-3xl font-bold text-foreground">Message Templates</h2>
        <p className="text-muted-foreground text-lg">Learn how to create, format, and get approval for WhatsApp message templates.</p>
        <p className="text-muted-foreground">WhatsApp requires all business-initiated messages to use pre-approved templates. You can include variables like <code>{`{{1}}`}</code> or <code>{`{{2}}`}</code> to personalize your messages.</p>
      </div>
    )
  },
  {
    id: "automations",
    title: "Automations & Webhooks",
    icon: Zap,
    content: (
      <div className="space-y-6">
        <h2 className="text-3xl font-bold text-foreground">Automations & Webhooks</h2>
        <p className="text-muted-foreground text-lg">Set up automatic replies and receive delivery status updates.</p>
        <p className="text-muted-foreground">Configure your Webhook URL in Settings. We will send POST requests whenever a message is delivered, read, or fails to send.</p>
      </div>
    )
  }
];

const Docs = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState(docSections[0].id);

  const activeContent = docSections.find(s => s.id === activeTab)?.content;

  return (
    <div className="flex h-screen bg-background text-foreground overflow-hidden">
      {/* Sidebar Navigation */}
      <aside className="w-72 bg-card border-r border-border flex flex-col h-full z-10 transition-all shadow-sm">
        <div className="h-16 flex items-center px-6 border-b border-border gap-4 cursor-pointer hover:bg-muted/50 transition-colors" onClick={() => navigate("/")}>
          <div className="p-1.5 rounded-md bg-secondary text-muted-foreground hover:text-foreground hover:bg-border transition-all">
            <ArrowLeft size={16} />
          </div>
          <span className="font-bold text-lg">Back to App</span>
        </div>
        
        <div className="p-6">
          <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-4">Documentation</h3>
          <nav className="space-y-1">
            {docSections.map((section) => (
              <button
                key={section.id}
                onClick={() => setActiveTab(section.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                  activeTab === section.id
                    ? "bg-primary/10 text-primary border border-primary/20 shadow-sm"
                    : "text-muted-foreground hover:bg-accent hover:text-foreground"
                }`}
              >
                <section.icon size={16} />
                {section.title}
              </button>
            ))}
          </nav>
        </div>
        
        <div className="mt-auto p-6 border-t border-border">
          <div className="bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/20 rounded-xl p-4">
            <Shield size={20} className="text-primary mb-2" />
            <h4 className="font-bold text-sm text-foreground mb-1">Need Help?</h4>
            <p className="text-xs text-muted-foreground">Contact our support 24/7 at support@hatbaliya.com</p>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto relative">
        <div className="absolute inset-0 bg-grid opacity-10 pointer-events-none" />
        <div className="max-w-4xl mx-auto px-10 py-16 relative z-10">
          <div className="mb-8 flex items-center gap-2 text-sm text-muted-foreground">
            <span>Docs</span>
            <ChevronRight size={14} />
            <span className="text-foreground font-medium">{docSections.find(s => s.id === activeTab)?.title}</span>
          </div>
          {activeContent}
        </div>
      </main>
    </div>
  );
};

export default Docs;
