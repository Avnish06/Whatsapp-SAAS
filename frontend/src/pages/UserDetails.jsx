import React, { useState } from "react";
import { ClipLoader } from "react-spinners";
import { AppUrl } from "./Login";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { 
  Building2, 
  User, 
  MapPin, 
  Globe, 
  AlignLeft, 
  Key, 
  Phone, 
  ShieldCheck, 
  Zap, 
  Clock, 
  Languages, 
  Settings as SettingsIcon,
  ChevronRight,
  ChevronLeft,
  CheckCircle,
  Briefcase
} from "lucide-react";

const UserDetails = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [testLoading, setTestLoading] = useState(false);
  const [testStatus, setTestStatus] = useState(null);

  const [formData, setFormData] = useState({
    fullName: "",
    role: "",
    companyName: "",
    industrytype: "",
    website: "",
    businessDescription: "",
    address: "",
    city: "",
    state: "",
    postcode: "",
    country: "India",
    contactsize: "0",
    whatsappAccessToken: "",
    whatsappPhoneNumberId: "",
    whatsappBusinessAccountId: "",
    display_name: "",
    timezone: "UTC+5:30",
    language: "English"
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (["whatsappAccessToken", "whatsappPhoneNumberId"].includes(e.target.name)) {
      setTestStatus(null);
    }
  };

  const handleTestConnection = async () => {
    if (!formData.whatsappAccessToken || !formData.whatsappPhoneNumberId) {
      toast.error("Please provide Access Token and Phone ID to test");
      return;
    }
    try {
      setTestLoading(true);
      const res = await axios.post(`${AppUrl}/campaign/verify-connection`, {
        whatsappAccessToken: formData.whatsappAccessToken,
        whatsappPhoneNumberId: formData.whatsappPhoneNumberId
      }, { withCredentials: true });

      if (res.data.success) {
        setTestStatus("success");
        toast.success("WhatsApp Connection Verified! ✅");
      }
    } catch (err) {
      setTestStatus("error");
      toast.error("Connection failed. Please check your credentials.");
    } finally {
      setTestLoading(false);
    }
  };

  const submitForm = async () => {
    try {
      setLoading(true);
      const response = await axios.post(`${AppUrl}/user-details`, formData, { withCredentials: true });
      toast.success("Profile fully configured! 🚀");
      navigate("/dashboard");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to save configuration");
    } finally {
      setLoading(false);
    }
  };

  const nextStep = () => setStep(prev => prev + 1);
  const prevStep = () => setStep(prev => prev - 1);

  const steps = [
    { title: "Business Profile", icon: User },
    { title: "Presence", icon: MapPin },
    { title: "WhatsApp Setup", icon: Zap },
    { title: "Preferences", icon: SettingsIcon }
  ];

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4 py-12 relative overflow-hidden">
      <div className="bg-grid absolute inset-0 opacity-10 pointer-events-none" />
      <div className="glow-spot opacity-5 pointer-events-none" />

      <div className="w-full max-w-2xl bg-card border border-border shadow-2xl rounded-[2rem] p-10 relative z-10 backdrop-blur-md">
        
        {/* Progress Header */}
        <div className="mb-12">
          <div className="flex justify-between items-center mb-8 px-2">
            {steps.map((s, i) => (
              <div key={i} className="flex flex-col items-center gap-3 relative z-10">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-500 ${
                  step > i + 1 ? "bg-primary text-primary-foreground" : 
                  step === i + 1 ? "bg-primary/20 text-primary ring-2 ring-primary ring-offset-4 ring-offset-card" : 
                  "bg-muted text-muted-foreground"
                }`}>
                  {step > i + 1 ? <CheckCircle size={22} /> : <s.icon size={22} />}
                </div>
                <span className={`text-[10px] font-black uppercase tracking-widest ${step === i + 1 ? "text-primary" : "text-muted-foreground opacity-50"}`}>
                  {s.title}
                </span>
              </div>
            ))}
            {/* Connecting Lines */}
            <div className="absolute top-16 left-16 right-16 h-[2px] bg-muted -z-0">
               <div className="h-full bg-primary transition-all duration-700" style={{ width: `${((step - 1) / (steps.length - 1)) * 100}%` }} />
            </div>
          </div>
          <h2 className="text-3xl font-black text-center text-foreground">
            {steps[step-1].title}
          </h2>
          <p className="text-center text-muted-foreground text-sm mt-2">
            Tell us more about your business to get started.
          </p>
        </div>

        <div className="space-y-8 min-h-[400px]">
          {step === 1 && (
            <div className="grid gap-6 animate-in slide-in-from-right-4 duration-500">
              <div className="grid md:grid-cols-2 gap-6">
                 <InputField icon={User} label="Full Name" name="fullName" value={formData.fullName} onChange={handleChange} placeholder="e.g. John Doe" />
                 <SelectField icon={Briefcase} label="Role" name="role" value={formData.role} onChange={handleChange} options={["CEO", "Marketer", "Developer", "Manager", "Owner"]} />
              </div>
              <InputField icon={Building2} label="Company Name" name="companyName" value={formData.companyName} onChange={handleChange} placeholder="Your Business Name" />
              <SelectField icon={SettingsIcon} label="Industry Type" name="industrytype" value={formData.industrytype} onChange={handleChange} options={["E-commerce", "Technology", "Healthcare", "Education", "Real Estate", "Other"]} />
              <button onClick={nextStep} className="w-full bg-primary text-primary-foreground py-4 rounded-2xl font-bold shadow-xl shadow-primary/20 hover:scale-[1.01] transition-all flex items-center justify-center gap-2 mt-4">
                Continue <ChevronRight size={20} />
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="grid gap-6 animate-in slide-in-from-right-4 duration-500">
              <InputField icon={Globe} label="Website URL" name="website" value={formData.website} onChange={handleChange} placeholder="https://example.com" />
              <div className="space-y-2">
                 <label className="text-xs font-black uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                    <AlignLeft size={14} /> Business Description
                 </label>
                 <textarea name="businessDescription" value={formData.businessDescription} onChange={handleChange} placeholder="Briefly describe what your business does..." className="w-full bg-background border border-border p-4 rounded-2xl focus:ring-2 focus:ring-primary outline-none transition-all min-h-[100px] resize-none" />
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                 <InputField icon={MapPin} label="City" name="city" value={formData.city} onChange={handleChange} />
                 <InputField icon={MapPin} label="State" name="state" value={formData.state} onChange={handleChange} />
              </div>
              <InputField icon={MapPin} label="Office Address" name="address" value={formData.address} onChange={handleChange} />
              <div className="flex gap-4 mt-4">
                 <button onClick={prevStep} className="flex-1 py-4 border border-border rounded-2xl font-bold hover:bg-muted text-muted-foreground transition-all flex items-center justify-center gap-2">
                    <ChevronLeft size={20} /> Back
                 </button>
                 <button onClick={nextStep} className="flex-2 bg-primary text-primary-foreground py-4 rounded-2xl font-bold shadow-xl shadow-primary/20 hover:scale-[1.01] transition-all flex items-center justify-center gap-2">
                    Step 3: Technical <ChevronRight size={20} />
                 </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="grid gap-6 animate-in slide-in-from-right-4 duration-500">
               <div className="p-5 bg-primary/5 border border-primary/20 rounded-2xl flex gap-4 items-start mb-2">
                  <ShieldCheck size={24} className="text-primary shrink-0 mt-1" />
                  <p className="text-xs text-foreground/80 leading-relaxed font-medium">
                    To automate your WhatsApp campaigns, we need your Meta API credentials. You can find these in your Meta Developers dashboard.
                  </p>
               </div>
               
               <InputField icon={Key} label="Permanent Access Token" name="whatsappAccessToken" type="password" value={formData.whatsappAccessToken} onChange={handleChange} placeholder="EAA..." />
               <div className="grid md:grid-cols-2 gap-6">
                  <InputField icon={Phone} label="Phone Number ID" name="whatsappPhoneNumberId" value={formData.whatsappPhoneNumberId} onChange={handleChange} placeholder="15 digits ID" />
                  <InputField icon={Building2} label="Business Account ID" name="whatsappBusinessAccountId" value={formData.whatsappBusinessAccountId} onChange={handleChange} placeholder="15 digits ID" />
               </div>

               <div className="flex items-center justify-between p-4 bg-muted/20 border border-border rounded-2xl">
                  <div className="flex items-center gap-3">
                     <div className={`p-2 rounded-full ${testStatus === 'success' ? 'bg-primary/20 text-primary' : testStatus === 'error' ? 'bg-destructive/20 text-destructive' : 'bg-muted text-muted-foreground'}`}>
                        {testStatus === 'success' ? <CheckCircle size={20} /> : <Zap size={20} />}
                     </div>
                     <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest">
                        {testStatus === 'success' ? "Connection Verified" : testStatus === 'error' ? "Connection Failed" : "Verification Status"}
                     </span>
                  </div>
                  <button onClick={handleTestConnection} disabled={testLoading || !formData.whatsappAccessToken} className="text-xs font-black text-primary hover:underline disabled:opacity-50">
                     {testLoading ? "Testing..." : "Test Connection"}
                  </button>
               </div>

               <div className="flex gap-4 mt-4">
                 <button onClick={prevStep} className="flex-1 py-4 border border-border rounded-2xl font-bold hover:bg-muted text-muted-foreground transition-all flex items-center justify-center gap-2">
                    <ChevronLeft size={20} /> Back
                 </button>
                 <button onClick={nextStep} className="flex-2 bg-primary text-primary-foreground py-4 rounded-2xl font-bold shadow-xl shadow-primary/20 hover:scale-[1.01] transition-all flex items-center justify-center gap-2">
                    Final Step <ChevronRight size={20} />
                 </button>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="grid gap-6 animate-in slide-in-from-right-4 duration-500">
               <InputField icon={Zap} label="WhatsApp Display Name" name="display_name" value={formData.display_name} onChange={handleChange} placeholder="Your Brand Name on WhatsApp" />
               <div className="grid md:grid-cols-2 gap-6">
                  <SelectField icon={Clock} label="Default Timezone" name="timezone" value={formData.timezone} onChange={handleChange} options={["UTC+5:30", "UTC+0:00", "UTC-5:00", "UTC+1:00", "UTC+8:00"]} />
                  <SelectField icon={Languages} label="Primary Language" name="language" value={formData.language} onChange={handleChange} options={["English", "Hindi", "Spanish", "French", "German"]} />
               </div>
               <div className="p-6 bg-accent rounded-3xl border border-border">
                  <p className="text-[10px] font-black uppercase text-muted-foreground tracking-widest mb-2">Summary</p>
                  <p className="text-sm font-medium leading-relaxed">
                     You're setting up <span className="text-primary">{formData.companyName || "your business"}</span> for <span className="text-primary">{formData.industrytype || "your industry"}</span> campaigns. You'll be using <span className="text-primary">{formData.display_name || "your brand"}</span> as the identity.
                  </p>
               </div>

               <div className="flex gap-4 mt-4">
                 <button onClick={prevStep} className="flex-1 py-4 border border-border rounded-2xl font-bold hover:bg-muted text-muted-foreground transition-all flex items-center justify-center gap-2">
                    <ChevronLeft size={20} /> Back
                 </button>
                 <button onClick={submitForm} disabled={loading} className="flex-2 bg-primary text-primary-foreground py-4 rounded-2xl font-bold shadow-xl shadow-primary/20 hover:scale-[1.05] active:scale-[0.98] transition-all flex items-center justify-center gap-2">
                    {loading ? <ClipLoader size={20} color="currentColor" /> : <>Finish Setup <CheckCircle size={20} /></>}
                 </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const InputField = ({ label, icon: Icon, ...props }) => (
  <div className="space-y-2">
    <label className="text-xs font-black uppercase tracking-widest text-muted-foreground flex items-center gap-2">
      {Icon && <Icon size={14} />} {label}
    </label>
    <input 
      {...props} 
      className="w-full bg-background border border-border p-4 rounded-2xl focus:ring-2 focus:ring-primary outline-none transition-all placeholder:text-muted-foreground/40 font-medium" 
    />
  </div>
);

const SelectField = ({ label, icon: Icon, options, ...props }) => (
  <div className="space-y-2">
    <label className="text-xs font-black uppercase tracking-widest text-muted-foreground flex items-center gap-2">
      {Icon && <Icon size={14} />} {label}
    </label>
    <select 
      {...props} 
      className="w-full bg-background border border-border p-4 rounded-2xl focus:ring-2 focus:ring-primary outline-none transition-all font-medium appearance-none"
    >
      <option value="">Select...</option>
      {options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
    </select>
  </div>
);

export default UserDetails;
