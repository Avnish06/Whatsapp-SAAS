import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useDetails } from "../Context/userContext";
import axios from "axios";
import { AppUrl } from "./Login";
import {
  Settings as SettingsIcon,
  Shield,
  Key,
  Phone,
  Info,
  Save,
  CheckCircle,
  ExternalLink,
  Zap,
  LayoutDashboard,
  Users as UsersIcon,
  BarChart2,
  LogOut,
  ChevronRight,
  RefreshCcw,
  Building2,
  Globe,
  AlignLeft,
  Clock,
  Languages,
  Briefcase,
  MapPin,
  User
} from "lucide-react";
import { toast } from "react-toastify";

const Settings = () => {
  const navigate = useNavigate();
  const { user, setUser } = useDetails();
  const [loading, setLoading] = useState(false);
  const [verifyLoading, setVerifyLoading] = useState(false);
  const [testStatus, setTestStatus] = useState(null); // 'success' | 'error' | null
  const [testMessage, setTestMessage] = useState("");
  const [activeTab, setActiveTab] = useState("whatsapp");
  
  const webhookUrl = `${window.location.protocol}//${window.location.host}/api/v1/webhook`;
  const verifyToken = "whatsapp_saas_token"; // Should ideally come from backend or env

  const [formData, setFormData] = useState({
    username: user?.username || "",
    phoneno: user?.phoneno || "",
    whatsappAccessToken: user?.whatsappAccessToken || "",
    whatsappPhoneNumberId: user?.whatsappPhoneNumberId || "",
    whatsappBusinessAccountId: user?.whatsappBusinessAccountId || "",
    // New Business Fields
    fullName: "",
    role: "",
    companyName: "",
    website: "",
    businessDescription: "",
    industrytype: "",
    address: "",
    city: "",
    state: "",
    postcode: "",
    country: "India",
    contactsize: 0,
    display_name: "",
    timezone: "UTC+5:30",
    language: "English"
  });

  useEffect(() => {
    if (!user) return;

    const fetchUserDetails = async () => {
      try {
        const res = await axios.get(`${AppUrl}/user-details`, { withCredentials: true });
        if (res.data) {
          setFormData(prev => ({
            ...prev,
            ...res.data,
            fullName: res.data.fullName || "",
            role: res.data.role || "",
            companyName: res.data.companyName || "",
            website: res.data.website || "",
            businessDescription: res.data.businessDescription || "",
            industrytype: res.data.industrytype || "",
            address: res.data.address || "",
            city: res.data.city || "",
            state: res.data.state || "",
            postcode: res.data.postcode || "",
            country: res.data.country || "India",
            contactsize: res.data.contactsize || 0,
            display_name: res.data.display_name || "",
            timezone: res.data.timezone || "UTC+5:30",
            language: res.data.language || "English"
          }));
        }
      } catch (err) {
        if (err.response?.status !== 401) {
          console.error("Failed to fetch user details", err);
        }
      }
    };
    fetchUserDetails();
  }, [user]);

  const sidebarItems = [
    { icon: LayoutDashboard, label: "Dashboard", path: "/dashboard" },
    { icon: Zap, label: "Campaigns", path: "/campaigns" },
    { icon: BarChart2, label: "Analytics", path: "/analytics" },
    { icon: UsersIcon, label: "Contacts", path: "/contacts" },
    { icon: SettingsIcon, label: "Settings", path: "/settings" },
  ];

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("user");
    navigate("/login");
  };

  const handleChange = (e) => {
    const value = e.target.name === "contactsize" ? Number(e.target.value) : e.target.value;
    setFormData({ ...formData, [e.target.name]: value });
  };

  const handleSave = async () => {
    try {
      setLoading(true);
      // 1. Save Profile/API Keys (In User Model)
      const resProfile = await axios.put(`${AppUrl}/auth/profile`, {
        username: formData.username,
        phoneno: formData.phoneno,
        whatsappAccessToken: formData.whatsappAccessToken,
        whatsappPhoneNumberId: formData.whatsappPhoneNumberId,
        whatsappBusinessAccountId: formData.whatsappBusinessAccountId
      }, { withCredentials: true });
      
      setUser(resProfile.data.user);

      // 2. Save Business Details (In Userdetail Model)
      await axios.post(`${AppUrl}/user-details`, formData, { withCredentials: true });

      toast.success("All settings saved successfully! ✅");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to save settings ❌");
    } finally {
      setLoading(false);
    }
  };

  const handleTestConnection = async () => {
    try {
      setVerifyLoading(true);
      setTestStatus(null);
      setTestMessage("");
      
      const res = await axios.post(`${AppUrl}/campaign/verify-connection`, {
        whatsappAccessToken: formData.whatsappAccessToken,
        whatsappPhoneNumberId: formData.whatsappPhoneNumberId
      }, { withCredentials: true });

      if (res.data.success) {
        setTestStatus("success");
        setTestMessage(`Connected to: ${res.data.details.status}`);
      }
    } catch (err) {
      setTestStatus("error");
      setTestMessage(err.response?.data?.message || "Connection failed. Check your keys and IDs.");
    } finally {
      setVerifyLoading(false);
    }
  };

  const steps = [
    { title: "Meta Developer Account", desc: "Sign up at developers.facebook.com" },
    { title: "Register Business", desc: "Complete business verification in Meta Business Suite" },
    { title: "App Approval", desc: "Request WhatsApp product in your Meta App" },
    { title: "Get Credentials", desc: "Copy Token and IDs from the WhatsApp dashboard" },
  ];

  return (
    <div className="flex h-[calc(100vh-4rem)] bg-background overflow-hidden relative">
      <div className="bg-grid absolute inset-0 opacity-10 pointer-events-none" />
      
      {/* Sidebar */}
      <nav className="w-64 bg-card border-r border-border flex flex-col z-10">
        <div className="h-16 flex items-center px-6 border-b border-border gap-2">
          <Zap size={20} className="text-primary" />
          <span className="font-bold text-lg text-foreground">Hatbaliya</span>
        </div>
        <div className="py-4 px-3 space-y-1">
          {sidebarItems.map((item) => (
            <button
              key={item.label}
              onClick={() => navigate(item.path)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all ${
                location.pathname === item.path || (item.label === "Settings" && activeTab === "whatsapp")
                  ? "bg-primary/10 text-primary border border-primary/20 shadow-sm"
                  : "text-muted-foreground hover:bg-accent hover:text-foreground"
              }`}
            >
              <item.icon size={18} /> <span>{item.label}</span>
            </button>
          ))}
        </div>
        <div className="mt-auto p-4 border-t border-border">
          <button onClick={handleLogout} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-destructive hover:bg-destructive/10 transition-all">
            <LogOut size={18} /> <span>Sign Out</span>
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto p-8 relative z-10">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="flex flex-col gap-2">
            <h1 className="text-3xl font-bold text-foreground">Settings</h1>
            <p className="text-muted-foreground">Configure your account and WhatsApp Business API integration.</p>
          </div>

          <div className="bg-card border border-border rounded-2xl shadow-xl overflow-hidden flex flex-col md:flex-row min-h-[500px]">
            {/* Context Tabs */}
            <div className="w-full md:w-64 border-b md:border-b-0 md:border-r border-border bg-muted/30 p-4 space-y-2">
              <button
                onClick={() => setActiveTab("whatsapp")}
                className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  activeTab === "whatsapp" ? "bg-background shadow-md text-foreground ring-1 ring-border" : "text-muted-foreground hover:bg-muted"
                }`}
              >
                WhatsApp API
              </button>
              <button
                onClick={() => setActiveTab("business")}
                className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  activeTab === "business" ? "bg-background shadow-md text-foreground ring-1 ring-border" : "text-muted-foreground hover:bg-muted"
                }`}
              >
                Business Profile
              </button>
              <button
                onClick={() => setActiveTab("general")}
                className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  activeTab === "general" ? "bg-background shadow-md text-foreground ring-1 ring-border" : "text-muted-foreground hover:bg-muted"
                }`}
              >
                Account Settings
              </button>
            </div>

            {/* Tab Content */}
            <div className="flex-1 p-8">
              {activeTab === "whatsapp" ? (
                <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2">
                  <div className="flex items-center gap-3 text-primary mb-2">
                    <Shield size={24} />
                    <h2 className="text-xl font-bold">API Integration</h2>
                  </div>

                  <div className="grid gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-muted-foreground uppercase tracking-widest flex items-center gap-2">
                        <Key size={14} /> Permanent Access Token
                      </label>
                      <input
                        type="password"
                        name="whatsappAccessToken"
                        value={formData.whatsappAccessToken}
                        onChange={handleChange}
                        placeholder="EAA..."
                        className="w-full bg-background border border-border p-3 rounded-xl focus:ring-2 focus:ring-primary outline-none transition-all font-mono text-sm"
                      />
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-muted-foreground uppercase tracking-widest flex items-center gap-2">
                          <Phone size={14} /> Phone Number ID
                        </label>
                        <input
                          type="text"
                          name="whatsappPhoneNumberId"
                          value={formData.whatsappPhoneNumberId}
                          onChange={handleChange}
                          placeholder="e.g. 1234567890123456"
                          className="w-full bg-background border border-border p-3 rounded-xl focus:ring-2 focus:ring-primary outline-none transition-all font-mono text-sm"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-muted-foreground uppercase tracking-widest flex items-center gap-2">
                          <Building2 size={14} /> Business Account ID
                        </label>
                        <input
                          type="text"
                          name="whatsappBusinessAccountId"
                          value={formData.whatsappBusinessAccountId}
                          onChange={handleChange}
                          placeholder="e.g. 1234567890123456"
                          className="w-full bg-background border border-border p-3 rounded-xl focus:ring-2 focus:ring-primary outline-none transition-all font-mono text-sm"
                        />
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4 items-center justify-between p-4 bg-muted/20 border border-border rounded-2xl">
                        <div className="flex items-center gap-3">
                            <div className={`p-2 rounded-full ${testStatus === 'success' ? 'bg-primary/20 text-primary' : testStatus === 'error' ? 'bg-destructive/20 text-destructive' : 'bg-muted text-muted-foreground'}`}>
                                {testStatus === 'success' ? <CheckCircle size={20} /> : <Zap size={20} />}
                            </div>
                            <div>
                                <p className="text-sm font-bold">Connection Status</p>
                                <p className={`text-[11px] ${testStatus === 'error' ? 'text-destructive font-medium' : 'text-muted-foreground'}`}>
                                    {testMessage || "Not tested yet"}
                                </p>
                            </div>
                        </div>
                        <button 
                            onClick={handleTestConnection}
                            disabled={verifyLoading || !formData.whatsappAccessToken || !formData.whatsappPhoneNumberId}
                            className="bg-background border border-border px-6 py-2 rounded-xl text-xs font-bold hover:bg-muted transition-all disabled:opacity-50"
                        >
                            {verifyLoading ? "Verifying..." : "Test Connection"}
                        </button>
                    </div>

                    <div className="space-y-4">
                        <div className="flex items-center gap-2">
                           <RefreshCcw size={18} className="text-primary" />
                           <h3 className="font-bold text-foreground">Webhook Configuration</h3>
                        </div>
                        <p className="text-xs text-muted-foreground">
                            Use these details in your Meta Dashboard (Webhooks section) to enable real-time message tracking (Delivered/Read status).
                        </p>
                        
                        <div className="grid gap-3">
                            <div className="p-4 bg-muted/20 border border-border rounded-xl">
                                <p className="text-[10px] font-black uppercase text-muted-foreground mb-1">Callback URL</p>
                                <div className="flex justify-between items-center">
                                    <code className="text-xs text-primary font-mono">{webhookUrl}</code>
                                    <button onClick={() => { navigator.clipboard.writeText(webhookUrl); toast.success("URL Copied!"); }} className="text-xs font-bold text-muted-foreground hover:text-foreground">Copy</button>
                                </div>
                            </div>
                            <div className="p-4 bg-muted/20 border border-border rounded-xl">
                                <p className="text-[10px] font-black uppercase text-muted-foreground mb-1">Verify Token</p>
                                <div className="flex justify-between items-center">
                                    <code className="text-xs text-primary font-mono">{verifyToken}</code>
                                    <button onClick={() => { navigator.clipboard.writeText(verifyToken); toast.success("Token Copied!"); }} className="text-xs font-bold text-muted-foreground hover:text-foreground">Copy</button>
                                </div>
                            </div>
                        </div>
                    </div>
                  </div>
                </div>
              ) : activeTab === "business" ? (
                <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2">
                  <div className="flex items-center gap-3 text-primary mb-2">
                    <Building2 size={24} />
                    <h2 className="text-xl font-bold">Business Details</h2>
                  </div>
                  <div className="grid gap-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <SettingsInput icon={Building2} label="Company Name" name="companyName" value={formData.companyName} onChange={handleChange} />
                      <SettingsInput icon={Globe} label="Website" name="website" value={formData.website} onChange={handleChange} placeholder="https://..." />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-muted-foreground uppercase tracking-widest flex items-center gap-2">
                        <AlignLeft size={14} /> Business Description
                      </label>
                      <textarea 
                        name="businessDescription" 
                        value={formData.businessDescription} 
                        onChange={handleChange} 
                        className="w-full bg-background border border-border p-3 rounded-xl focus:ring-2 focus:ring-primary outline-none transition-all min-h-[100px]"
                      />
                    </div>
                    <div className="grid md:grid-cols-3 gap-6">
                      <SettingsInput label="City" name="city" value={formData.city} onChange={handleChange} />
                      <SettingsInput label="State" name="state" value={formData.state} onChange={handleChange} />
                      <SettingsInput label="Postcode" name="postcode" value={formData.postcode} onChange={handleChange} />
                    </div>
                    <SettingsInput icon={MapPin} label="Address" name="address" value={formData.address} onChange={handleChange} />
                    <div className="grid md:grid-cols-3 gap-6">
                      <SettingsInput icon={Zap} label="WhatsApp Display Name" name="display_name" value={formData.display_name} onChange={handleChange} />
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-muted-foreground uppercase tracking-widest flex items-center gap-2">
                          <Clock size={14} /> Timezone
                        </label>
                        <select name="timezone" value={formData.timezone} onChange={handleChange} className="w-full bg-background border border-border p-3 rounded-xl focus:ring-2 focus:ring-primary outline-none transition-all appearance-none">
                          <option>UTC+5:30</option>
                          <option>UTC+0:00</option>
                        </select>
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-muted-foreground uppercase tracking-widest flex items-center gap-2">
                          <Languages size={14} /> Language
                        </label>
                        <select name="language" value={formData.language} onChange={handleChange} className="w-full bg-background border border-border p-3 rounded-xl focus:ring-2 focus:ring-primary outline-none transition-all appearance-none">
                          <option>English</option>
                          <option>Hindi</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2">
                  <div className="flex items-center gap-3 text-primary mb-2">
                    <User size={24} />
                    <h2 className="text-xl font-bold">Account Info</h2>
                  </div>
                  <div className="grid gap-6">
                    <SettingsInput icon={User} label="Full Name" name="fullName" value={formData.fullName} onChange={handleChange} />
                    <div className="grid md:grid-cols-2 gap-6">
                      <SettingsInput icon={LayoutDashboard} label="Username" name="username" value={formData.username} onChange={handleChange} />
                      <SettingsInput icon={Phone} label="Login Phone Number" name="phoneno" value={formData.phoneno} onChange={handleChange} />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-muted-foreground uppercase tracking-widest flex items-center gap-2">
                         <Briefcase size={14} /> Industry Type
                      </label>
                      <select name="industrytype" value={formData.industrytype} onChange={handleChange} className="w-full bg-background border border-border p-3 rounded-xl focus:ring-2 focus:ring-primary outline-none transition-all appearance-none">
                        <option>E-commerce</option>
                        <option>Technology</option>
                        <option>Healthcare</option>
                        <option>Education</option>
                        <option>Other</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}

              <div className="mt-12 pt-8 border-t border-border flex justify-end">
                <button
                  onClick={handleSave}
                  disabled={loading}
                  className="flex items-center gap-2 px-8 py-3 bg-primary text-primary-foreground rounded-xl font-bold shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50"
                >
                  {loading ? (
                    <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
                  ) : (
                    <Save size={18} />
                  )}
                  Save All Settings
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const SettingsInput = ({ label, icon: Icon, ...props }) => (
  <div className="space-y-2">
    <label className="text-sm font-bold text-muted-foreground uppercase tracking-widest flex items-center gap-2">
      {Icon && <Icon size={14} />} {label}
    </label>
    <input
      {...props}
      className="w-full bg-background border border-border p-3 rounded-xl focus:ring-2 focus:ring-primary outline-none transition-all"
    />
  </div>
);

export default Settings;
