import React, { useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useDetails } from "../Context/userContext";
import {
  Zap,
  ArrowRight,
  Play,
  Palette,
  MessageSquare,
  Users,
  BarChart2,
  Lock,
  Smartphone,
  Shield,
  Send,
  Hexagon,
  Triangle,
  Circle,
  Box,
  Layers,
  CheckCheck,
  Star,
  Sparkles,
} from "lucide-react";
import Pricing from "./Pricing";
import Footer from "./Footer";

const brandLogo = "/Modern tech logo on blue background.png";

const features = [
  {
    title: "Instant Messages",
    icon: Send,
    desc: "Send personalized WhatsApp messages to thousands of customers instantly with high delivery rates.",
  },
  {
    title: "Automation",
    icon: Zap,
    desc: "Set up automated chatbots and workflows triggered by user interactions to provide 24/7 support.",
  },
  {
    title: "CRM Integration",
    icon: Users,
    desc: "Manage your contacts and segment them based on their interests and past interactions.",
  },
  {
    title: "Detailed Analytics",
    icon: BarChart2,
    desc: "Track delivery, read, and reply rates in real-time with our comprehensive dashboard.",
  },
  {
    title: "Secure & Reliable",
    icon: Lock,
    desc: "Full encryption and official API integration ensure your business communications are safe.",
  },
  {
    title: "Mobile Optimized",
    icon: Smartphone,
    desc: "Manage your campaigns on the go with our fully responsive and mobile-friendly interface.",
  },
];

const waTemplates = [
  {
    label: "FLASH SALE",
    badge: null,
    sender: "ShopEasy Deals",
    time: "Now",
    bgColor: "#075E54",
    accentColor: "#25D366",
    title: "🔥 Flash Sale — 70% OFF",
    body: "Hurry! Our Mega Sale is live. Get up to 70% OFF on all items. Exclusive for our WhatsApp family!",
    cta: "Shop Now →",
    tag: "E-COMMERCE",
  },
  {
    label: "MOST POPULAR",
    badge: "⚡ Most Popular",
    sender: "RetailPro",
    time: "Just now",
    bgColor: "#111827",
    accentColor: "#10b981",
    title: "Order Confirmed! 📦",
    body: "Hi Rahul, your order #RP-4821 is on its way. Expected delivery: Tomorrow by 6 PM. Tap below to track.",
    cta: "Track My Order →",
    tag: "ORDER UPDATE",
  },
  {
    label: "APPOINTMENT",
    badge: null,
    sender: "HealthFirst Clinic",
    time: "10m ago",
    bgColor: "#1e293b",
    accentColor: "#3b82f6",
    title: "Reminder: Your Appointment 📅",
    body: "Hi Priya! Your appointment with Dr. Sharma is confirmed for Tomorrow at 10:00 AM. Reply YES to confirm.",
    cta: "Confirm Visit →",
    tag: "HEALTHCARE",
  },
];

const logos = [
  { icon: Hexagon, name: "Acme" },
  { icon: Triangle, name: "Vercel" },
  { icon: Circle, name: "Circle" },
  { icon: Box, name: "Dropbox" },
  { icon: Layers, name: "Layers" },
];

const testimonials = [
  {
    name: "Aaditya Sharma",
    role: "Marketing Head @ Bharat Dynamics",
    content: "Hatbaliya has completely transformed how we engage with our customers. The automation features are second to none.",
    avatar: "https://i.pravatar.cc/150?u=aaditya",
    rating: 5
  },
  {
    name: "Priya Patel",
    role: "Founder of Indian Artisans",
    content: "The visual editor is so intuitive. We went live with our first campaign in under 10 minutes. Highly recommended!",
    avatar: "https://i.pravatar.cc/150?u=priya",
    rating: 5
  },
  {
    name: "Rohan Gupta",
    role: "CEO of LogisticsX",
    content: "The analytics dashboard gives us deep insights into delivery rates. It's been a game changer for our conversion rates.",
    avatar: "https://i.pravatar.cc/150?u=rohan",
    rating: 4
  },
  {
    name: "Ananya Iyer",
    role: "Digital Strategy Manager @ TechIndia",
    content: "The ability to broadcast messages while maintaining a personal touch has doubled our engagement rates.",
    avatar: "https://i.pravatar.cc/150?u=ananya",
    rating: 5
  },
  {
    name: "Vikram Singh",
    role: "Sales Director @ GlobalConnect",
    content: "Automating our support FAQs on WhatsApp has reduced our ticket volume by 40%. The ROI is incredible.",
    avatar: "https://i.pravatar.cc/150?u=vikram",
    rating: 5
  },
  {
    name: "Ishita Malhotra",
    role: "Customer Success Lead @ SaaSFlow India",
    content: "Setting up abandoned cart recovery on WhatsApp was super easy. Our recovery rate has improved significantly.",
    avatar: "https://i.pravatar.cc/150?u=ishita",
    rating: 5
  }
];

// Hardcoded pricingPlans array removed as we now use the backend-connected Pricing.jsx

const workflowSteps = [
  {
    step: "Step 01",
    title: "Campaign Name",
    desc: "Start by defining your campaign identity. Set internal names and goals to keep your marketing efforts organized.",
    icon: Zap,
  },
  {
    step: "Step 02",
    title: "Import Contacts",
    desc: "Upload your audience list seamlessly. Support for CSV imports or direct integration with your existing tools.",
    icon: Users,
  },
  {
    step: "Step 03",
    title: "Select Type",
    desc: "Choose the perfect format for your message. From regular notifications to automated sequences.",
    icon: Send,
  },
  {
    step: "Step 04",
    title: "Write Message",
    desc: "Draft compelling messages. Ensure your message grabs attention right from the notification.",
    icon: Smartphone,
  },
  {
    step: "Step 05",
    title: "Editor",
    desc: "Use our visual builder to create stunning message templates in minutes without writing a single line of code.",
    icon: Sparkles,
  },
  {
    step: "Step 06",
    title: "Preview & Send",
    desc: "Test across devices, review your checklist, and schedule your campaign for the perfect delivery time.",
    icon: Shield,
  },
];

const FeatureCard = ({ icon: Icon, title, desc }) => {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    cardRef.current.style.setProperty("--mouse-x", `${x}px`);
    cardRef.current.style.setProperty("--mouse-y", `${y}px`);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className="feature-card-modern group"
    >
      <div className="relative z-10">
        <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-6 bg-primary/20 text-primary group-hover:scale-110 group-hover:shadow-[0_0_30px_rgba(15,157,142,0.3)] transition-all duration-300 animate-float">
          <Icon size={24} className="animate-pulse-slow" />
        </div>
        <h3 className="text-xl font-semibold mb-3">{title}</h3>
        <p className="text-sm text-muted-foreground leading-relaxed">
          {desc}
        </p>
      </div>
    </div>
  );
};

const WhatsAppTemplatePhone = ({ template, featured }) => {
  const { sender, time, title, body, cta, tag, accentColor, badge } = template;
  return (
    <div className={`wa-phone-card ${ featured ? "wa-phone-featured" : "wa-phone-side" } group`}>
      {badge && (
        <div className="wa-phone-badge">{badge}</div>
      )}
      <div className="wa-phone-inner">
        {/* WhatsApp-style header */}
        <div className="wa-phone-header">
          <div className="wa-phone-avatar">
            <span>{sender.charAt(0)}</span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-[11px] font-bold text-foreground truncate">{sender}</p>
            <p className="text-[9px] text-muted-foreground">WhatsApp Business • {time}</p>
          </div>
          <CheckCheck size={12} className="shrink-0" style={{ color: accentColor }} />
        </div>
        {/* Message bubble */}
        <div className="wa-phone-bubble">
          <p className="text-[12px] font-bold mb-1 text-foreground">{title}</p>
          <p className="text-[10px] leading-relaxed text-muted-foreground">{body}</p>
          <button
            className="wa-phone-cta mt-3 text-[10px] font-bold w-full py-1.5 rounded-lg transition-all"
            style={{ backgroundColor: accentColor, color: "#fff" }}
          >
            {cta}
          </button>
        </div>
        {/* Footer tag */}
        <div className="wa-phone-footer">
          <span className="text-[8px] font-semibold tracking-wider" style={{ color: accentColor }}>{tag}</span>
        </div>
      </div>
    </div>
  );
};

// PricingCard component removed as it is now handled by Pricing.jsx

const TestimonialCard = ({ name, role, content, avatar, rating }) => {
  return (
    <div className="card-glass p-8 rounded-2xl border border-border bg-card/50 backdrop-blur-sm group hover-glow-effect transition-all duration-300">
      <div className="flex gap-1 mb-4 text-accent">
        {[...Array(5)].map((_, i) => (
          <Zap key={i} size={14} fill={i < rating ? "currentColor" : "none"} className={i < rating ? "text-accent" : "text-muted-foreground/30"} />
        ))}
      </div>
      <p className="text-foreground/90 italic mb-8 leading-relaxed">
        "{content}"
      </p>
      <div className="flex items-center gap-4">
        <img src={avatar} alt={name} className="w-12 h-12 rounded-full border-2 border-primary/20" />
        <div>
          <h4 className="font-bold text-foreground text-sm">{name}</h4>
          <p className="text-muted-foreground text-xs">{role}</p>
        </div>
      </div>
    </div>
  );
};

const Home = () => {
  const navigate = useNavigate();
  const { user, setUser } = useDetails();

  const handleLogout = () => {
    setUser(null);
    navigate("/login");
  };

  return (
    <div className="min-h-screen text-foreground overflow-x-hidden selection:bg-primary/30">
      {/* Redundant Navbar removed - Global Header handles this */}

      {/* ===== HERO ===== */}
      <section className="relative pt-[160px] pb-24 overflow-hidden min-h-[80vh] flex items-center">
        <div className="grid-bg"></div>
        <div className="glow-spot"></div>

        <div className="relative z-10 max-w-[900px] mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 mb-8">
            <img src="/image.png" alt="Meta" className="h-5 w-auto object-contain rounded-md" />
            <span className="text-accent text-[13px] font-medium tracking-wide">✓ Verified Meta Business Partners</span>
          </div>

          <h1 className="text-[64px] leading-[1.1] font-bold tracking-[-1.5px] mb-6 text-foreground">
            Scale Your Business with <br />
            <span className="text-gradient">Intelligent WhatsApp Marketing</span>
          </h1>

          <img 
            src={brandLogo} 
            alt="Colvo" 
            className="h-32 w-32 object-cover rounded-full mx-auto mb-8 shadow-2xl border-4 border-white/10 transition-all hover:scale-105" 
          />
          <p className="text-lg text-muted-foreground max-w-[540px] mx-auto mb-12 leading-relaxed">
            The all-in-one platform to automate your customer engagement on the world's most popular messaging app.
          </p>

          <div className="flex flex-wrap gap-4 justify-center mb-20">
            <button
              className="btn-primary-glow flex items-center gap-2 group shadow-[0_0_30px_rgba(15,157,142,0.3)]"
              onClick={() => navigate(user ? "/dashboard" : "/signup")}
            >
              {user ? "Go to Dashboard" : "Start Your Free Trial"}
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </button>
            {user && (
              <button
                className="btn-secondary-outline flex items-center gap-2"
                onClick={() => navigate("/profile")}
              >
                <Users size={16} /> View Profile
              </button>
            )}
            <button className="btn-secondary-outline flex items-center gap-2">
              <Play size={14} /> Watch Demo
            </button>
          </div>

          <div>
            <p className="text-[12px] font-semibold tracking-[1px] text-muted-foreground mb-6">
              RELIABLE &amp; TRUSTED SOLUTIONS
            </p>
            <div className="relative overflow-hidden logo-fade-mask">
              <div className="flex gap-10 py-2 animate-scroll-logos">
                {[...logos, ...logos].map(({ icon: Icon, name }, idx) => (
                  <div key={`${name}-${idx}`} className="flex items-center gap-2 text-xl font-bold text-foreground opacity-50 hover:opacity-100 hover:text-primary transition-all whitespace-nowrap cursor-default shrink-0">
                    <Icon size={20} /> {name}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== FEATURES ===== */}
      <section id="features" className="py-32 border-t border-border bg-background relative overflow-hidden">
        {/* Row 1: Instant Messages */}
        <div className="max-w-[1200px] mx-auto px-6 mb-40">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-10">
              <div className="w-14 h-14 rounded-[18px] bg-secondary border border-border flex items-center justify-center text-primary shadow-[0_0_20px_rgba(15,157,142,0.15)]">
                <Send size={28} />
              </div>
              <div className="space-y-6">
                <h2 className="text-5xl font-bold text-foreground tracking-tight">
                  Instant Messages
                </h2>
                <p className="text-xl text-muted-foreground leading-relaxed max-w-[500px]">
                  Send personalized WhatsApp messages to thousands of customers instantly with high delivery rates. Engage your audience effectively and drive conversions.
                </p>
              </div>
              <button 
                onClick={() => navigate("/signup")}
                className="px-10 py-4 bg-primary text-primary-foreground rounded-2xl font-bold text-lg hover:scale-[1.02] active:scale-[0.98] transition-all shadow-[0_0_40px_rgba(15,157,142,0.3)]"
              >
                Start Messaging
              </button>
            </div>
            
            <div className="relative h-[450px] flex items-center justify-center group">
              <div className="absolute inset-0 bg-primary/20 blur-[140px] rounded-full opacity-50"></div>
              {/* High-fidelity CSS/SVG Network Visual */}
              <div className="relative w-full h-full scale-110">
                <svg viewBox="0 0 400 300" className="w-full h-full drop-shadow-[0_0_15px_rgba(15,157,142,0.4)]">
                   <defs>
                    <radialGradient id="nodeGradient" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#0f9d8e" />
                      <stop offset="100%" stopColor="transparent" />
                    </radialGradient>
                    <filter id="glow">
                      <feGaussianBlur stdDeviation="1.5" result="coloredBlur"/>
                      <feMerge>
                        <feMergeNode in="coloredBlur"/><feMergeNode in="SourceGraphic"/>
                      </feMerge>
                    </filter>
                  </defs>
                  
                  {/* Central Hub */}
                  <g className="animate-pulse">
                    <circle cx="200" cy="150" r="40" fill="url(#nodeGradient)" opacity="0.1" />
                    <circle cx="200" cy="150" r="2" fill="#0f9d8e" filter="url(#glow)" />
                  </g>
                  
                  {/* Random Interconnected Nodes */}
                  {[...Array(20)].map((_, i) => {
                    const x = 100 + Math.random() * 200;
                    const y = 80 + Math.random() * 140;
                    return (
                      <g key={i}>
                        <circle cx={x} cy={y} r="1.5" fill="#0f9d8e" opacity="0.8" filter="url(#glow)" />
                        {i % 3 === 0 && (
                          <line x1="200" y1="150" x2={x} y2={y} stroke="#0f9d8e" strokeWidth="0.5" opacity="0.3" strokeDasharray="2 2" />
                        )}
                      </g>
                    );
                  })}
                  
                  {/* Outer Cloud Particles */}
                  {[...Array(50)].map((_, i) => (
                     <circle 
                        key={`p-${i}`} 
                        cx={200 + (Math.random() - 0.5) * 300} 
                        cy={150 + (Math.random() - 0.5) * 200} 
                        r={0.5 + Math.random()} 
                        fill="#0f9d8e" 
                        opacity={0.1 + Math.random() * 0.4} 
                        className="animate-pulse"
                        style={{ animationDelay: `${Math.random() * 2}s` }}
                     />
                  ))}
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Row 2: Categorized Features */}
        <div className="max-w-[1200px] mx-auto px-6 mb-40 grid md:grid-cols-2 gap-8">
          {/* Section 1: Workflow & Integration */}
          <div className="bg-card border border-border rounded-[40px] p-12 space-y-10 group hover:border-primary/20 transition-all duration-700 shadow-xl">
            <h3 className="text-2xl font-bold text-foreground">Workflow & Integration</h3>
            <div className="space-y-12">
              <div className="flex gap-6 items-start">
                <div className="w-14 h-14 rounded-2xl bg-secondary border border-border flex items-center justify-center text-primary shrink-0 shadow-[0_0_15px_rgba(15,157,142,0.1)]">
                  <Zap size={24} fill="currentColor" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-foreground mb-2">Automation</h4>
                  <p className="text-muted-foreground leading-relaxed">Set up automated chatbots and workflows triggered by user interactions to provide 24/7 support.</p>
                </div>
              </div>
              <div className="flex gap-6 items-start">
                <div className="w-14 h-14 rounded-2xl bg-secondary border border-border flex items-center justify-center text-primary shrink-0 shadow-[0_0_15px_rgba(15,157,142,0.1)]">
                  <Users size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-foreground mb-2">CRM Integration</h4>
                  <p className="text-muted-foreground leading-relaxed">Manage your contacts and segment them based on their interests and past interactions seamlessly.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Section 2: Insights & Security */}
          <div className="bg-card border border-border rounded-[40px] p-12 space-y-10 group hover:border-primary/20 transition-all duration-700 shadow-xl">
            <h3 className="text-2xl font-bold text-foreground">Insights & Security</h3>
            <div className="space-y-12">
              <div className="flex gap-6 items-start">
                <div className="w-14 h-14 rounded-2xl bg-secondary border border-border flex items-center justify-center text-primary shrink-0 shadow-[0_0_15px_rgba(15,157,142,0.1)]">
                  <BarChart2 size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-foreground mb-2">Detailed Analytics</h4>
                  <p className="text-muted-foreground leading-relaxed">Track delivery, read, and reply rates in real-time with our comprehensive analytics dashboard.</p>
                </div>
              </div>
              <div className="flex gap-6 items-start">
                <div className="w-14 h-14 rounded-2xl bg-secondary border border-border flex items-center justify-center text-primary shrink-0 shadow-[0_0_15px_rgba(15,157,142,0.1)]">
                  <Shield size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-foreground mb-2">Secure & Reliable</h4>
                  <p className="text-muted-foreground leading-relaxed">Full encryption and official API integration ensure your business communications are safe.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Row 3: Mobile Optimized */}
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="order-2 lg:order-1 relative group h-[550px] flex items-center justify-center">
              <div className="absolute inset-0 bg-primary/10 blur-[120px] rounded-full opacity-30"></div>
              {/* Premium Phone Mockups (CSS) */}
              <div className="relative flex items-center justify-center -space-x-20">
                  {/* Left Phone */}
                  <div className="w-[280px] h-[580px] bg-card border-[8px] border-border rounded-[48px] shadow-2xl relative z-10 rotate-[-8deg] group-hover:rotate-[-4deg] transition-transform duration-700 overflow-hidden">
                     <div className="absolute top-0 left-1/2 -translate-x-1/2 w-28 h-7 bg-border rounded-b-[18px] z-20 flex items-center justify-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-foreground/5"></div>
                        <div className="w-8 h-1 rounded-full bg-foreground/10"></div>
                     </div>
                    {/* Content */}
                    <div className="p-6 pt-12 space-y-6">
                       <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-primary/20 border border-primary/40"></div>
                          <div className="w-24 h-3 bg-white/10 rounded-full"></div>
                       </div>
                       {[...Array(5)].map((_, i) => (
                          <div key={i} className={`w-[85%] p-4 rounded-3xl ${i % 2 === 0 ? "bg-primary text-primary-foreground ml-auto rounded-tr-none" : "bg-secondary border border-border rounded-tl-none"}`}>
                             <div className={`h-2 rounded-full mb-2 ${i % 2 === 0 ? "bg-white/30" : "bg-muted"} ${i % 3 === 0 ? "w-full" : "w-2/3"}`}></div>
                          </div>
                       ))}
                    </div>
                 </div>
                  {/* Right Phone */}
                  <div className="w-[280px] h-[580px] bg-card border-[8px] border-border rounded-[48px] shadow-2xl relative translate-y-16 rotate-[8deg] group-hover:rotate-[4deg] transition-transform duration-700 overflow-hidden">
                     <div className="absolute top-0 left-1/2 -translate-x-1/2 w-28 h-7 bg-border rounded-b-[18px] z-20"></div>
                     <div className="p-6 pt-12 space-y-6">
                        <div className="h-40 bg-primary/10 border border-primary/20 rounded-3xl flex items-center justify-center">
                           <BarChart2 size={48} className="text-primary opacity-50" />
                        </div>
                        <div className="space-y-4">
                           <div className="w-full h-8 bg-secondary border border-border rounded-2xl"></div>
                           <div className="w-3/4 h-8 bg-secondary border border-border rounded-2xl"></div>
                           <div className="w-full h-32 bg-primary group-hover:bg-primary/90 transition-colors rounded-3xl"></div>
                        </div>
                     </div>
                  </div>
              </div>
            </div>

            <div className="order-1 lg:order-2 space-y-12">
              <div className="w-14 h-14 rounded-[18px] bg-secondary border border-border flex items-center justify-center text-primary shadow-[0_0_20px_rgba(15,157,142,0.15)]">
                <Smartphone size={28} />
              </div>
              <div className="space-y-6">
                <h2 className="text-5xl font-bold text-foreground tracking-tight">
                  Mobile Optimized
                </h2>
                <p className="text-xl text-muted-foreground leading-relaxed max-w-[500px]">
                  Manage your campaigns on the go with our fully responsive and mobile-friendly interface. Never miss an important customer interaction, no matter where you are.
                </p>
              </div>
              <div className="flex flex-wrap gap-5 pt-4">
                <button className="flex items-center gap-4 px-8 py-4 bg-secondary border border-border rounded-2xl hover:border-primary/50 hover:bg-muted transition-all group scale-100 hover:scale-105 active:scale-95">
                   <iconify-icon icon="ic:baseline-apple" style={{ fontSize: "28px", color: "white" }}></iconify-icon>
                   <div className="text-left font-bold">
                     <p className="text-[10px] text-muted-foreground">Download on the</p>
                     <p className="text-lg">App Store</p>
                   </div>
                </button>
                <button className="flex items-center gap-4 px-8 py-4 bg-[#0a0a0a] border border-white/10 rounded-2xl hover:border-primary/50 hover:bg-[#111] transition-all group scale-100 hover:scale-105 active:scale-95">
                   <iconify-icon icon="logos:google-play-icon" style={{ fontSize: "24px" }}></iconify-icon>
                   <div className="text-left font-bold">
                     <p className="text-[10px] text-muted-foreground">Get it on</p>
                     <p className="text-lg">Google Play</p>
                   </div>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== TEMPLATES COLLAGE ===== */}
      <section id="templates" className="py-24 border-t border-border overflow-hidden bg-gradient-to-b from-primary/5 to-transparent">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="text-center max-w-[600px] mx-auto mb-16">
            <h2 className="text-4xl font-bold mb-4">
              Ready-to-use{" "}
              <span className="text-gradient">Templates</span>
            </h2>
            <p className="text-lg text-muted-foreground">
              Launch your WhatsApp campaigns in minutes with our high-converting message designs, built for every industry.
            </p>
          </div>

          {/* Phone mockup collage */}
          <div className="wa-collage-wrapper">
            {waTemplates.map((t, i) => (
              <WhatsAppTemplatePhone
                key={i}
                template={t}
                featured={i === 1}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ===== WORKFLOW ===== */}
      <section id="workflow" className="py-24 border-t border-border">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="text-center max-w-[600px] mx-auto mb-16">
            <h2 className="text-4xl font-bold mb-4 text-foreground">Campaign Workflow</h2>
            <p className="text-lg text-muted-foreground">
              Create stunning WhatsApp campaigns in minutes with our intuitive step-by-step process.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {workflowSteps.map((s) => (
              <div key={s.title} className="card p-8 border border-border bg-card group hover-glow-effect transition-all duration-300 rounded-2xl">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-6 text-primary bg-primary/20 group-hover:scale-110 group-hover:shadow-[0_0_30px_rgba(15,157,142,0.3)] transition-all duration-300 animate-glow-pulse">
                  <s.icon size={32} className="animate-float" />
                </div>
                <div className="space-y-4">
                  <span className="text-[12px] uppercase tracking-wider font-bold text-primary">
                    {s.step}
                  </span>
                  <h3 className="text-xl font-bold text-foreground">
                    {s.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {s.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== SECURE PRICING CTA (Imported from Pricing.jsx) ===== */}
      <section id="pricing">
        <Pricing asSection={true} />
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section id="testimonials" className="py-24 border-t border-border bg-accent/5">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="text-center max-w-[600px] mx-auto mb-16">
            <h2 className="text-gradient text-4xl font-bold mb-4">Trusted by Industry Leaders</h2>
            <p className="text-lg text-muted-foreground">
              See what our customers have to say about their experience with Hatbaliya.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((t) => (
              <TestimonialCard key={t.name} {...t} />
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="py-24 relative overflow-hidden">
        <div className="bg-gradient-cta"></div>
        <div className="max-w-[1200px] mx-auto px-6 relative z-10">
          <div className="cta-shell">
            <div className="cta-card">
              <div className="cta-badge">
                <div className="cta-badge-dot"></div>
                Now in public beta
              </div>
              <h2 className="cta-title">
                Start engaging your customers <span>today</span>
              </h2>
              <p className="cta-subtitle">
                Set up your first automated campaign in less than 5 minutes. No
                credit card required.
              </p>
              <div className="cta-button-wrapper-snip">
                <div 
                  className="cta-button-snip" 
                  onClick={() => navigate("/signup")}
                >
                  Get started for free
                  <iconify-icon
                    icon="lucide:arrow-right"
                    style={{ fontSize: "16px", color: "currentColor" }}
                  ></iconify-icon>
                </div>
                <div
                  className="cta-secondary-button-snip"
                  onClick={() => navigate("/pricing")}
                >
                  View pricing
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;
