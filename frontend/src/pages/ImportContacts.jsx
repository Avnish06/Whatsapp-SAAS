import { useState } from "react";
import { useCampaign } from "../Context/CampaignContext";
import axios from "axios";
import * as XLSX from "xlsx";
import { AppUrl } from "./Login";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import CampaignLayout from "../layouts/CampaignLayout.jsx";

const ImportContacts = () => {
  const { campaign, setCampaign } = useCampaign();
  const [method, setMethod] = useState("manual");
  const [manualPhone, setManualPhone] = useState("");
  const [dragging, setDragging] = useState(false);
  const navigate = useNavigate();

  const storeContact = async () => {
    try {
      const response = await axios.post(
        `${AppUrl}/contacts`,
        { contacts: campaign.contacts },
        { withCredentials: true }
      );
      toast.success(response.data.message);
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.message || "Something went wrong");
    }
  };

  const addManual = () => {
    if (!manualPhone) return;
    const phone = manualPhone.replace(/\D/g, "");
    if (phone.length < 10) {
      toast.error("Invalid phone number");
      return;
    }
    if (campaign.contacts.includes(phone)) {
      toast.warning("Already added");
      return;
    }
    setCampaign({
      ...campaign,
      contacts: [...campaign.contacts, phone],
    });
    setManualPhone("");
  };

  const processFile = (file) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const data = e.target.result;
      const workbook = XLSX.read(data, { type: "binary" });
      const sheet = workbook.Sheets[workbook.SheetNames[0]];
      const json = XLSX.utils.sheet_to_json(sheet);
      const phones = json
        .map((row) => String(row.Phone || row.phone || row.Mobile || row.mobile || "").replace(/\D/g, ""))
        .filter((p) => p.length >= 10);
      
      if (!phones.length) {
        toast.error("No valid phone numbers found");
        return;
      }
      const merged = [...new Set([...campaign.contacts, ...phones])];
      setCampaign({ ...campaign, contacts: merged });
      toast.success(`Imported ${phones.length} contacts`);
    };
    reader.readAsBinaryString(file);
  };

  const handleFile = (e) => {
    const file = e.target.files[0];
    if (file) processFile(file);
  };

  const removePhone = (phone) => {
    setCampaign({
      ...campaign,
      contacts: campaign.contacts.filter((p) => p !== phone),
    });
  };

  return (
    <CampaignLayout>
      <div className="space-y-8">
        <h1 className="text-3xl font-bold text-foreground">Import Contacts 📥</h1>

        <div className="bg-card border border-border shadow-xl rounded-2xl p-8 space-y-8">
          <div>
            <h2 className="font-semibold mb-4 text-muted-foreground">Select Import Method</h2>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              <MethodCard title="Manual" icon="✍️" active={method === "manual"} onClick={() => setMethod("manual")} />
              <MethodCard title="Excel / CSV" icon="📊" active={method === "excel"} onClick={() => setMethod("excel")} />
              <MethodCard title="CRM" icon="🏢" disabled />
              <MethodCard title="Previous" icon="📂" disabled />
            </div>
          </div>
          
          {method === "manual" && (
            <div className="space-y-4">
              <h3 className="font-semibold text-foreground">Add Phone Number</h3>
              <div className="flex gap-3">
                <input
                  value={manualPhone}
                  onChange={(e) => setManualPhone(e.target.value)}
                  placeholder="e.g. 919876543210"
                  className="flex-1 bg-background border border-border p-3 rounded-xl text-foreground focus:ring-2 focus:ring-primary/50 outline-none transition-all"
                />
                <button onClick={addManual} className="bg-primary text-primary-foreground px-8 rounded-xl font-bold hover:scale-[1.02] active:scale-[0.98] transition-all shadow-lg shadow-primary/20">Add</button>
              </div>
            </div>
          )}

          {method === "excel" && (
            <div className="space-y-4">
              <h3 className="font-semibold text-foreground">Upload Excel / CSV</h3>
              <div
                onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
                onDragLeave={() => setDragging(false)}
                onDrop={(e) => { e.preventDefault(); setDragging(false); const file = e.dataTransfer.files[0]; if (file) processFile(file); }}
                className={`border-2 border-dashed p-10 rounded-2xl text-center transition-all ${dragging ? "border-primary bg-primary/5" : "border-border hover:border-primary/30"}`}
              >
                <p className="mb-2 text-foreground font-medium">Drag & Drop File</p>
                <input type="file" accept=".xlsx,.xls,.csv" onChange={handleFile} hidden id="file" />
                <label htmlFor="file" className="cursor-pointer inline-flex items-center px-6 py-2 rounded-full bg-primary/10 text-primary text-sm font-bold hover:bg-primary/20 transition-all">Browse File</label>
              </div>
            </div>
          )}

          {campaign.contacts.length > 0 && (
            <div className="pt-4 border-t border-border">
              <div className="flex justify-between mb-4">
                <p className="text-sm text-muted-foreground">Total: <span className="text-foreground font-bold">{campaign.contacts.length}</span></p>
              </div>
              <div className="max-h-60 overflow-y-auto rounded-xl border border-border">
                <table className="w-full text-sm">
                  <thead className="bg-muted text-muted-foreground">
                    <tr>
                      <th className="px-4 py-2 font-medium">#</th>
                      <th className="px-4 py-2 font-medium">Phone Number</th>
                      <th className="px-4 py-2 font-medium text-center">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {campaign.contacts.map((phone, i) => (
                      <tr key={phone} className="hover:bg-muted/50 transition-colors">
                        <td className="px-4 py-2 text-muted-foreground font-mono">{i + 1}</td>
                        <td className="px-4 py-2 font-medium">{phone}</td>
                        <td className="px-4 py-2 text-center">
                          <button onClick={() => removePhone(phone)} className="text-destructive text-xs font-bold hover:underline">Remove</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="flex justify-center gap-4 mt-8">
                <button onClick={storeContact} className="bg-primary/10 text-primary border border-primary/20 px-10 py-3 rounded-xl font-bold hover:bg-primary/20 transition-all">Save to Contacts</button>
                <button onClick={() => navigate("/campaign/type")} className="bg-primary text-primary-foreground px-10 py-3 rounded-xl font-bold hover:scale-[1.02] active:scale-[0.98] transition-all shadow-lg shadow-primary/20">Next Step →</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </CampaignLayout>
  );
};

const MethodCard = ({ title, icon, onClick, active, disabled }) => (
  <div
    onClick={!disabled ? onClick : undefined}
    className={`border rounded-xl p-4 text-center cursor-pointer transition-all ${active ? "border-primary bg-primary/5 shadow-lg scale-105" : "border-border hover:bg-accent"} ${disabled ? "opacity-30 cursor-not-allowed" : ""}`}
  >
    <div className="text-3xl mb-2">{icon}</div>
    <p className={`font-bold text-xs ${active ? "text-primary" : "text-muted-foreground"}`}>{title}</p>
    {disabled && <p className="text-[8px] text-muted-foreground/60 mt-1 uppercase tracking-tighter">Soon</p>}
  </div>
);

export default ImportContacts;
