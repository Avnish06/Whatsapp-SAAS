import React, { useState } from "react";
import axios from "axios";
import { AppUrl } from "../pages/Login";

const CreateTemplate = () => {
  const [loading, setLoading] = useState(false);
  const [previewImage, setPreviewImage] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [formData, setFormData] = useState({ name: "", category: "", componentName: "" });
  const [fields, setFields] = useState([{ name: "", label: "", type: "text", defaultValue: "" }]);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPreviewImage(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleFieldChange = (index, e) => {
    const updated = [...fields];
    updated[index][e.target.name] = e.target.value;
    setFields(updated);
  };

  const addField = () => setFields([...fields, { name: "", label: "", type: "text", defaultValue: "" }]);
  const removeField = (index) => setFields(fields.filter((_, i) => i !== index));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const data = new FormData();
      data.append("name", formData.name);
      data.append("category", formData.category);
      data.append("componentName", formData.componentName);
      data.append("fields", JSON.stringify(fields));
      if (previewImage) data.append("previewImage", previewImage);

      await axios.post(`${AppUrl}/template/createtemplate`, data);
      alert("Template Created Successfully ✅");
    } catch (error) {
      console.error(error);
      alert("Failed to create template ❌");
    } finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen bg-background py-16 px-4">
      <div className="max-w-4xl mx-auto bg-card border border-border p-10 rounded-3xl shadow-2xl">
        <h1 className="text-3xl font-bold mb-8">Author New Template ✍️</h1>
        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="grid md:grid-cols-3 gap-6">
            <Input label="Name" name="name" value={formData.name} onChange={handleChange} required />
            <Input label="Category" name="category" value={formData.category} onChange={handleChange} required />
            <Input label="Component" name="componentName" value={formData.componentName} onChange={handleChange} required />
          </div>

          <div className="space-y-4">
            <h2 className="text-xl font-bold border-b border-border pb-2">Variables & Fields</h2>
            {fields.map((field, index) => (
              <div key={index} className="grid md:grid-cols-4 gap-4 bg-muted/30 p-4 rounded-xl items-end border border-border">
                <Input label="Var Name" name="name" value={field.name} onChange={(e) => handleFieldChange(index, e)} />
                <Input label="Label" name="label" value={field.label} onChange={(e) => handleFieldChange(index, e)} />
                <div>
                   <label className="block text-xs font-bold uppercase text-muted-foreground mb-1">Type</label>
                   <select name="type" value={field.type} onChange={(e) => handleFieldChange(index, e)} className="w-full bg-background border border-border p-2 rounded-lg text-sm">
                      <option value="text">Text</option>
                      <option value="image">Image</option>
                      <option value="button">Button</option>
                   </select>
                </div>
                <button type="button" onClick={() => removeField(index)} className="text-destructive font-bold text-xs pb-3">Remove</button>
              </div>
            ))}
            <button type="button" onClick={addField} className="text-primary font-bold text-sm">+ Add New Field</button>
          </div>

          <button type="submit" disabled={loading} className="w-full bg-primary text-white py-4 rounded-2xl font-bold shadow-xl shadow-primary/20 hover:opacity-90 disabled:opacity-50 transition-all">
            {loading ? "Publishing..." : "Finalize & Publish Template"}
          </button>
        </form>
      </div>
    </div>
  );
};

const Input = ({ label, ...props }) => (
  <div>
    <label className="block text-xs font-bold uppercase text-muted-foreground mb-1 tracking-wider">{label}</label>
    <input {...props} className="w-full bg-background border border-border p-3 rounded-xl text-sm focus:ring-2 focus:ring-primary/50 outline-none transition-all" />
  </div>
);

export default CreateTemplate;
