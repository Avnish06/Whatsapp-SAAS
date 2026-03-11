import React, { useEffect, useState } from "react";
import axios from "axios";
import { AppUrl } from "./Login";
import { 
  BarChart3, 
  Zap, 
  Users, 
  MessageSquare, 
  TrendingUp, 
  Clock,
  ArrowUpRight,
  RefreshCcw
} from "lucide-react";

const Analytics = () => {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState(new Date());

  const fetchAnalytics = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get(`${AppUrl}/analytics`, { withCredentials: true });
      setAnalytics(data);
      setLastUpdated(new Date());
    } catch (err) {
      console.error("Analytics Error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAnalytics();
  }, []);

  if (loading && !analytics) return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-transparent"></div>
    </div>
  );

  return (
    <div className="pt-28 pb-12 px-6 min-h-screen bg-background relative">
      <div className="bg-grid absolute inset-0 opacity-10 pointer-events-none" />
      
      <div className="max-w-6xl mx-auto space-y-8 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="space-y-1">
            <h1 className="text-4xl font-black text-foreground tracking-tight">Campaign Analytics</h1>
            <p className="text-muted-foreground flex items-center gap-2 text-sm">
              <Clock size={14} /> Last updated: {lastUpdated.toLocaleTimeString()}
            </p>
          </div>
          <button 
            onClick={fetchAnalytics} 
            disabled={loading}
            className="flex items-center gap-2 px-6 py-2 bg-muted/50 hover:bg-muted border border-border rounded-xl transition-all text-sm font-bold"
          >
            <RefreshCcw size={14} className={loading ? "animate-spin" : ""} /> Refresh Data
          </button>
        </div>
        
        <div className="grid md:grid-cols-3 gap-6">
          <StatBox 
            title="Total Messages" 
            value={analytics?.totalSent || 0} 
            icon={MessageSquare} 
            color="text-primary" 
            bgColor="bg-primary/10"
            trend="+12%" 
          />
          <StatBox 
            title="Engagement (Open)" 
            value={analytics?.totalOpened || 0} 
            icon={Zap} 
            color="text-amber-500" 
            bgColor="bg-amber-500/10"
            trend="Live"
          />
          <StatBox 
            title="Live Campaigns" 
            value={analytics?.totalCampaigns || 0} 
            icon={BarChart3} 
            color="text-indigo-500" 
            bgColor="bg-indigo-500/10"
          />
        </div>

        <div className="bg-card rounded-3xl border border-border shadow-2xl overflow-hidden backdrop-blur-sm">
          <div className="p-8 border-b border-border flex justify-between items-center">
             <h2 className="text-xl font-bold flex items-center gap-3">
               <TrendingUp className="text-primary" /> Performance Breakdown
             </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-muted/30 text-muted-foreground text-left">
                  <th className="py-4 px-8 font-bold uppercase tracking-widest text-[10px]">Campaign Name</th>
                  <th className="px-8 font-bold uppercase tracking-widest text-[10px]">Messages Sent</th>
                  <th className="px-8 font-bold uppercase tracking-widest text-[10px]">Open Rate</th>
                  <th className="px-8 font-bold uppercase tracking-widest text-[10px]">Current Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {analytics?.campaigns.map(c => (
                  <tr key={c.id} className="hover:bg-muted/20 transition-colors group">
                    <td className="py-6 px-8 font-bold text-foreground">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                          <Zap size={16} />
                        </div>
                        {c.name}
                      </div>
                    </td>
                    <td className="px-8 font-medium text-foreground">
                      {c.sent.toLocaleString()}
                    </td>
                    <td className="px-8">
                       <div className="flex items-center gap-2">
                         <span className="font-bold text-foreground">
                           {c.sent > 0 ? Math.round((c.opened / c.sent) * 100) : 0}%
                         </span>
                         <div className="w-24 h-1.5 bg-muted rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-primary" 
                              style={{ width: `${c.sent > 0 ? (c.opened / c.sent) * 100 : 0}%` }}
                            />
                         </div>
                       </div>
                    </td>
                    <td className="px-8">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 text-[10px] font-black uppercase tracking-widest rounded-full bg-primary/10 text-primary border border-primary/20">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                        {c.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

const StatBox = ({ title, value, icon: Icon, color, bgColor, trend }) => (
  <div className="bg-card p-8 rounded-3xl border border-border shadow-xl relative group overflow-hidden transition-all hover:border-primary/30">
    <div className={`absolute top-0 right-0 w-32 h-32 ${bgColor} opacity-20 blur-3xl -mr-16 -mt-16 group-hover:opacity-40 transition-all`} />
    <div className="flex justify-between items-start mb-4">
      <div className={`p-3 rounded-2xl ${bgColor} ${color}`}>
        <Icon size={24} />
      </div>
      {trend && (
        <span className={`text-[10px] font-black px-2 py-1 rounded-lg ${bgColor} ${color} flex items-center gap-1`}>
          {trend} <ArrowUpRight size={10} />
        </span>
      )}
    </div>
    <h3 className="text-muted-foreground text-xs font-bold uppercase tracking-[0.2em] mb-1">{title}</h3>
    <p className="text-4xl font-black text-foreground">{value.toLocaleString()}</p>
  </div>
);

export default Analytics;
