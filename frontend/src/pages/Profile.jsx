import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useDetails } from "../Context/userContext";
import axios from "axios";
import { AppUrl } from "./Login";
import {
  User,
  Mail,
  Phone,
  Calendar,
  Edit2,
  LogOut,
  LayoutDashboard,
  Zap,
  BarChart2,
  FileText,
  Users as UsersIcon,
  CheckCircle,
  Shield,
  Settings as SettingsIcon,
  CreditCard,
  Sparkles,
  Info,
} from "lucide-react";

const Profile = () => {
  const navigate = useNavigate();
  const { user, setUser } = useDetails();

  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [fetchLoading, setFetchLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [formData, setFormData] = useState({
    username: user?.username || "",
    email: user?.email || "",
    phoneno: user?.phoneno || "",
    password: "",
  });

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      setFetchLoading(true);
      const res = await axios.get(`${AppUrl}/auth/profile`, { withCredentials: true });
      setUser(res.data.user);
      setFormData({
        username: res.data.user.username || "",
        email: res.data.user.email || "",
        phoneno: res.data.user.phoneno || "",
        password: "",
      });
    } catch (err) {
      console.error("Failed to fetch profile", err);
    } finally {
      setFetchLoading(false);
    }
  };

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
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    try {
      setLoading(true);
      setError("");
      setSuccess("");
      const res = await axios.put(`${AppUrl}/auth/profile`, formData, { withCredentials: true });
      setUser(res.data.user);
      setSuccess("Profile updated successfully! ✅");
      setIsEditing(false);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update profile ❌");
    } finally {
      setLoading(false);
    }
  };

  if (fetchLoading) {
    return (
      <div className="flex h-[calc(100vh-4rem)] items-center justify-center bg-background text-foreground">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-transparent"></div>
      </div>
    );
  }

  return (
    <div className="flex h-[calc(100vh-4rem)] bg-background overflow-hidden relative">
      <div className="bg-grid absolute inset-0 opacity-10 pointer-events-none" />
      <nav className="w-64 bg-card border-r border-border flex flex-col z-10 transition-all">
        <div className="h-16 flex items-center px-6 border-b border-border gap-2">
          <Zap size={20} className="text-primary" />
          <span className="font-bold text-lg text-foreground">Hatbaliya</span>
        </div>
        <div className="py-4 px-3 space-y-1">
          {sidebarItems.map((item) => (
            <button key={item.label} onClick={() => navigate(item.path)} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-muted-foreground hover:bg-accent hover:text-foreground transition-all">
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

      <div className="flex-1 overflow-y-auto p-8 relative z-10">
        <div className="max-w-4xl mx-auto space-y-10">
          <div className="flex justify-between items-center bg-card/40 backdrop-blur-md p-6 rounded-3xl border border-border shadow-2xl overflow-hidden relative group">
            <div className="absolute -right-16 -top-16 w-48 h-48 bg-primary/10 rounded-full blur-3xl transition-all group-hover:bg-primary/20" />
            <div className="flex items-center gap-6 relative z-10">
              <div className="w-20 h-20 rounded-2xl bg-primary/20 flex items-center justify-center border border-primary/30 shadow-inner">
                <User size={40} className="text-primary" />
              </div>
              <div>
                <h1 className="text-3xl font-black text-foreground tracking-tight">{user?.username || "Admin"}</h1>
                <p className="text-muted-foreground flex items-center gap-2 font-medium">
                  <Mail size={14} /> {user?.email}
                </p>
              </div>
            </div>
            {!isEditing && (
              <button 
                onClick={() => setIsEditing(true)} 
                className="relative z-10 flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-2xl hover:scale-105 transition-all font-bold shadow-xl shadow-primary/20 active:scale-95"
              >
                <Edit2 size={16} /> Edit Profile
              </button>
            )}
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Account Information */}
            <div className="bg-card border border-border rounded-3xl p-8 shadow-2xl backdrop-blur-sm space-y-8">
              <div className="flex items-center gap-3 text-primary border-b border-border pb-4">
                <Shield size={24} />
                <h2 className="text-xl font-bold">Profile Details</h2>
              </div>
              
              {success && <div className="p-4 bg-primary/10 text-primary border border-primary/20 rounded-2xl text-sm font-bold animate-in fade-in slide-in-from-top-4">{success}</div>}
              {error && <div className="p-4 bg-destructive/10 text-destructive border border-destructive/20 rounded-2xl text-sm font-bold animate-in fade-in slide-in-from-top-4">{error}</div>}

              <div className="space-y-6">
                <ProfileField label="Full Name" icon={User} name="username" value={formData.username} isEditing={isEditing} onChange={handleChange} />
                <ProfileField label="Email Address" icon={Mail} name="email" value={formData.email} isEditing={isEditing} onChange={handleChange} disabled={true} />
                <ProfileField label="Phone Number" icon={Phone} name="phoneno" value={formData.phoneno} isEditing={isEditing} onChange={handleChange} />
                {isEditing && <ProfileField label="New Password" icon={Shield} type="password" name="password" value={formData.password} isEditing={true} onChange={handleChange} placeholder="Leave blank to keep current" />}
              </div>

              {isEditing && (
                <div className="flex gap-4 pt-4">
                  <button onClick={() => setIsEditing(false)} className="flex-1 py-3 px-6 border border-border rounded-2xl hover:bg-muted text-muted-foreground hover:text-foreground transition-all font-bold">Cancel</button>
                  <button onClick={handleSave} disabled={loading} className="flex-1 py-3 px-6 bg-primary text-primary-foreground rounded-2xl hover:scale-[1.02] transition-all font-bold shadow-xl shadow-primary/20 disabled:opacity-50 active:scale-[0.98]">
                    {loading ? "Saving..." : "Save Changes"}
                  </button>
                </div>
              )}
            </div>

            {/* Current Plan Section */}
            <div className="bg-card border border-border rounded-3xl p-8 shadow-2xl backdrop-blur-sm space-y-8 relative overflow-hidden">
              <div className="absolute -left-12 -bottom-12 w-40 h-40 bg-primary/5 rounded-full blur-2xl" />
              
              <div className="flex items-center gap-3 text-primary border-b border-border pb-4">
                <CreditCard size={24} />
                <h2 className="text-xl font-bold">Subscription Plan</h2>
              </div>

              <div className="relative z-10 flex flex-col h-full">
                {user?.plan ? (
                  <div className="space-y-6">
                    <div className="flex items-center justify-between p-4 bg-primary/5 border border-primary/20 rounded-2xl">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center text-primary border border-primary/30">
                          <Sparkles size={24} />
                        </div>
                        <div>
                          <p className="text-xs font-black uppercase text-primary tracking-widest leading-none mb-1">Active Now</p>
                          <h3 className="text-xl font-black text-foreground">{user.plan.planName}</h3>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-black text-primary">₹{user.plan.Cost}</p>
                        <p className="text-[10px] font-bold text-muted-foreground uppercase">{user.plan.duration}</p>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest flex items-center gap-2">
                        <Info size={14} /> Plan Benefits
                      </p>
                      <div className="grid grid-cols-1 gap-2">
                        {user.plan.features?.map((feature, i) => (
                          <div key={i} className="flex items-start gap-2 text-sm text-foreground/80 font-medium">
                            <CheckCircle size={16} className="text-primary mt-0.5 shrink-0" />
                            <span>{feature}</span>
                          </div>
                        ))}
                        {(!user.plan.features || user.plan.features.length === 0) && (
                          <p className="text-sm text-muted-foreground italic font-medium">No specific features listed for this plan.</p>
                        )}
                      </div>
                    </div>

                    <button 
                      onClick={() => navigate("/pricing")}
                      className="w-full mt-4 py-4 px-6 bg-foreground text-background rounded-2xl font-black text-sm uppercase tracking-widest hover:opacity-90 transition-all shadow-xl shadow-foreground/10 active:scale-[0.98]"
                    >
                      Upgrade Your Plan
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center py-10 space-y-6 text-center">
                    <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center text-muted-foreground">
                      <CreditCard size={32} />
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-xl font-bold text-foreground">No Active Plan</h3>
                      <p className="text-sm text-muted-foreground max-w-[240px] font-medium">
                        You haven't subscribed to any plan yet. Unlock premium features today!
                      </p>
                    </div>
                    <button 
                      onClick={() => navigate("/pricing")}
                      className="py-3 px-8 bg-primary text-primary-foreground rounded-2xl font-bold shadow-xl shadow-primary/20 hover:scale-105 active:scale-95 transition-all"
                    >
                      View Pricing
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const ProfileField = ({ label, icon: Icon, name, value, isEditing, onChange, type = "text", placeholder, disabled = false }) => (
  <div className="space-y-2 group">
    <label className="text-xs font-black uppercase text-muted-foreground tracking-widest flex items-center gap-2">
      <Icon size={14} className="group-focus-within:text-primary transition-colors" /> {label}
    </label>
    {isEditing ? (
      <input 
        type={type} 
        name={name} 
        value={value} 
        onChange={onChange} 
        placeholder={placeholder} 
        disabled={disabled}
        className="w-full bg-background border border-border p-3.5 rounded-2xl focus:ring-2 focus:ring-primary outline-none transition-all font-semibold disabled:opacity-50 disabled:cursor-not-allowed" 
      />
    ) : (
      <div className="p-3.5 bg-muted/20 border border-border/50 rounded-2xl flex items-center justify-between group-hover:bg-muted/30 transition-all">
        <p className="text-base font-bold text-foreground">{value || "Not set"}</p>
        {!disabled && <Edit2 size={12} className="text-muted-foreground opacity-0 group-hover:opacity-100 transition-all" />}
      </div>
    )}
  </div>
);

export default Profile;
