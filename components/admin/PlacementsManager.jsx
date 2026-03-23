"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Trash2, Pencil, CheckCircle2, XCircle } from "lucide-react";
import { toast } from "sonner";

export default function PlacementsManager({ initialData }) {
  const [placements, setPlacements] = useState(initialData);
  const [isEditing, setIsEditing] = useState(null);
  const [formData, setFormData] = useState({ name: "", role: "", company: "", imageUrl: "", isActive: true, order: 0 });
  const router = useRouter();

  const handleEdit = (placement) => {
    setIsEditing(placement._id);
    setFormData({ 
      name: placement.name, 
      role: placement.role, 
      company: placement.company, 
      imageUrl: placement.imageUrl || "", 
      isActive: placement.isActive, 
      order: placement.order || 0 
    });
  };

  const handleCancel = () => {
    setIsEditing(null);
    setFormData({ name: "", role: "", company: "", imageUrl: "", isActive: true, order: 0 });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const url = isEditing === "new" ? "/api/admin/placements" : `/api/admin/placements/${isEditing}`;
      const method = isEditing === "new" ? "POST" : "PUT";
      
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        const { data } = await res.json();
        toast.success(`Placement ${isEditing === 'new' ? 'added' : 'updated'}`);
        if (isEditing === "new") {
          setPlacements([...placements, data]);
        } else {
          setPlacements(placements.map(p => p._id === isEditing ? data : p));
        }
        handleCancel();
        router.refresh();
      } else {
        toast.error("Failed to save placement");
      }
    } catch (err) {
      toast.error("An error occurred");
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this placement?")) return;
    try {
      const res = await fetch(`/api/admin/placements/${id}`, { method: "DELETE" });
      if (res.ok) {
        toast.success("Placement deleted");
        setPlacements(placements.filter(p => p._id !== id));
        router.refresh();
      }
    } catch (err) {
      toast.error("Failed to delete placement");
    }
  };

  const handleToggleActive = async (id, current) => {
    try {
      const res = await fetch(`/api/admin/placements/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isActive: !current }),
      });
      if (res.ok) {
        setPlacements(placements.map(p => p._id === id ? { ...p, isActive: !current } : p));
        router.refresh();
      }
    } catch (err) { /* ignore */ }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center bg-white p-4 rounded-xl shadow-sm border border-gray-100">
        <div>
          <h1 className="text-xl font-bold text-gray-800">Placements Manager</h1>
          <p className="text-sm text-gray-500">Manage student success stories shown in the Students Corner.</p>
        </div>
        {!isEditing && (
          <Button onClick={() => setIsEditing("new")} className="bg-primary text-white">
            + Add Placement
          </Button>
        )}
      </div>

      {isEditing && (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h2 className="text-lg font-bold mb-4">{isEditing === "new" ? "Add New Placement" : "Edit Placement"}</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Student Name</Label>
                <Input required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
              </div>
              <div className="space-y-2">
                <Label>Role / Job Title</Label>
                <Input required value={formData.role} onChange={e => setFormData({...formData, role: e.target.value})} />
              </div>
              <div className="space-y-2">
                <Label>Company</Label>
                <Input required value={formData.company} onChange={e => setFormData({...formData, company: e.target.value})} />
              </div>
              <div className="space-y-2">
                <Label>Image URL</Label>
                <Input value={formData.imageUrl} onChange={e => setFormData({...formData, imageUrl: e.target.value})} placeholder="https://..." />
              </div>
              <div className="space-y-2">
                <Label>Display Order</Label>
                <Input type="number" value={formData.order} onChange={e => setFormData({...formData, order: parseInt(e.target.value)})} />
              </div>
              <div className="flex items-center gap-2 pt-8">
                <input type="checkbox" id="isActive" checked={formData.isActive} onChange={e => setFormData({...formData, isActive: e.target.checked})} className="w-4 h-4 rounded border-gray-300" />
                <Label htmlFor="isActive" className="cursor-pointer">Active (Visible on site)</Label>
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-4">
              <Button type="button" variant="outline" onClick={handleCancel}>Cancel</Button>
              <Button type="submit">Save Placement</Button>
            </div>
          </form>
        </div>
      )}

      {!isEditing && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left text-gray-600">
              <thead className="text-xs text-gray-700 uppercase bg-gray-50 border-b">
                <tr>
                  <th className="px-6 py-4 w-16">Photo</th>
                  <th className="px-6 py-4">Student Info</th>
                  <th className="px-6 py-4">Company</th>
                  <th className="px-6 py-4 text-center">Status</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {placements.map(p => (
                  <tr key={p._id} className="border-b hover:bg-gray-50/50">
                    <td className="px-6 py-4">
                      <div className="w-10 h-10 rounded-full bg-gray-200 overflow-hidden flex items-center justify-center text-xs text-gray-500">
                        {p.imageUrl ? <img src={p.imageUrl} alt={p.name} className="w-full h-full object-cover" /> : "No Pic"}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-bold text-gray-900">{p.name}</div>
                      <div className="text-xs text-gray-500">{p.role}</div>
                    </td>
                    <td className="px-6 py-4">{p.company}</td>
                    <td className="px-6 py-4 text-center">
                      <button onClick={() => handleToggleActive(p._id, p.isActive)} className="focus:outline-none">
                        {p.isActive ? <CheckCircle2 className="text-success mx-auto" size={20} /> : <XCircle className="text-gray-400 mx-auto" size={20} />}
                      </button>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Button variant="outline" size="sm" className="h-8 w-8 p-0" onClick={() => handleEdit(p)}>
                          <Pencil size={14} className="text-gray-600" />
                        </Button>
                        <Button variant="outline" size="sm" className="h-8 w-8 p-0 border-danger/20 hover:bg-danger/10" onClick={() => handleDelete(p._id)}>
                          <Trash2 size={14} className="text-danger" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
                {placements.length === 0 && (
                  <tr>
                    <td colSpan={5} className="text-center py-8 text-gray-500 italic">No placements found.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
