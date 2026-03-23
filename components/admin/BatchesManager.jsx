"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Trash2, Pencil, CheckCircle2, XCircle, Users, Calendar, Clock } from "lucide-react";
import { toast } from "sonner";

export default function BatchesManager({ initialData, courses }) {
  const [batches, setBatches] = useState(initialData);
  const [isEditing, setIsEditing] = useState(null);
  const [formData, setFormData] = useState({ 
    courseId: "", name: "", startDate: "", timing: "", mode: "offline", instructor: "", capacity: 30, enrolled: 0, isActive: true 
  });
  const router = useRouter();

  const handleEdit = (batch) => {
    setIsEditing(batch._id);
    setFormData({ 
      courseId: typeof batch.courseId === 'object' ? batch.courseId._id : batch.courseId, 
      name: batch.name, 
      startDate: batch.startDate ? new Date(batch.startDate).toISOString().split('T')[0] : "", 
      timing: batch.timing || "", 
      mode: batch.mode || "offline", 
      instructor: batch.instructor || "", 
      capacity: batch.capacity || 30, 
      enrolled: batch.enrolled || 0,
      isActive: batch.isActive 
    });
  };

  const handleCancel = () => {
    setIsEditing(null);
    setFormData({ courseId: courses[0]?._id || "", name: "", startDate: "", timing: "", mode: "offline", instructor: "", capacity: 30, enrolled: 0, isActive: true });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.courseId) return toast.error("Please select a course");

    try {
      const url = isEditing === "new" ? "/api/admin/batches" : `/api/admin/batches/${isEditing}`;
      const method = isEditing === "new" ? "POST" : "PUT";
      
      const payload = {
        ...formData,
        startDate: new Date(formData.startDate).toISOString(),
      };

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        const { data } = await res.json();
        toast.success(`Batch ${isEditing === 'new' ? 'created' : 'updated'}`);
        if (isEditing === "new") {
          setBatches([data, ...batches]);
        } else {
          setBatches(batches.map(b => b._id === isEditing ? data : b));
        }
        handleCancel();
        router.refresh();
      } else {
        toast.error("Failed to save batch");
      }
    } catch (err) {
      toast.error("An error occurred");
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this batch?")) return;
    try {
      const res = await fetch(`/api/admin/batches/${id}`, { method: "DELETE" });
      if (res.ok) {
        toast.success("Batch deleted");
        setBatches(batches.filter(b => b._id !== id));
        router.refresh();
      }
    } catch (err) {
      toast.error("Failed to delete batch");
    }
  };

  const handleToggleActive = async (id, current) => {
    try {
      const res = await fetch(`/api/admin/batches/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isActive: !current }),
      });
      if (res.ok) {
        setBatches(batches.map(b => b._id === id ? { ...b, isActive: !current } : b));
        router.refresh();
      }
    } catch (err) { /* ignore */ }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center bg-white p-4 rounded-xl shadow-sm border border-gray-100">
        <div>
          <h1 className="text-xl font-bold text-gray-800">Batches Manager</h1>
          <p className="text-sm text-gray-500">Schedule and manage upcoming course batches.</p>
        </div>
        {!isEditing && (
          <Button onClick={() => {
            setIsEditing("new");
            setFormData(prev => ({ ...prev, courseId: courses.length > 0 ? courses[0]._id : "" }));
          }} className="bg-primary hover:bg-primary-dark text-white">
            + Schedule Batch
          </Button>
        )}
      </div>

      {isEditing && (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h2 className="text-lg font-bold mb-4 border-b pb-2">{isEditing === "new" ? "Schedule New Batch" : "Edit Batch"}</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="space-y-2">
                <Label>Course</Label>
                <select 
                  required 
                  value={formData.courseId} 
                  onChange={e => setFormData({...formData, courseId: e.target.value})}
                  className="w-full px-3 py-2 border rounded-md text-sm outline-none focus:ring-1 focus:ring-primary"
                >
                  <option value="" disabled>Select a Course</option>
                  {courses.map(c => (
                    <option key={c._id} value={c._id}>{c.title}</option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <Label>Batch Name / Tag</Label>
                <Input required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} placeholder="e.g. Weekend Special, Morning Batch" />
              </div>
              <div className="space-y-2">
                <Label>Start Date</Label>
                <Input type="date" required value={formData.startDate} onChange={e => setFormData({...formData, startDate: e.target.value})} />
              </div>
              <div className="space-y-2">
                <Label>Timings</Label>
                <Input required value={formData.timing} onChange={e => setFormData({...formData, timing: e.target.value})} placeholder="10:00 AM - 1:00 PM" />
              </div>
              <div className="space-y-2">
                <Label>Mode</Label>
                <select 
                  value={formData.mode} 
                  onChange={e => setFormData({...formData, mode: e.target.value})}
                  className="w-full px-3 py-2 border rounded-md text-sm outline-none focus:ring-1 focus:ring-primary"
                >
                  <option value="offline">Offline / Classroom</option>
                  <option value="online">Online / Live</option>
                  <option value="hybrid">Hybrid</option>
                </select>
              </div>
              <div className="space-y-2">
                <Label>Instructor</Label>
                <Input value={formData.instructor} onChange={e => setFormData({...formData, instructor: e.target.value})} placeholder="Instructor Name" />
              </div>
              <div className="space-y-2">
                <Label>Total Seats / Capacity</Label>
                <Input type="number" required value={formData.capacity} onChange={e => setFormData({...formData, capacity: parseInt(e.target.value)})} min={1} />
              </div>
              <div className="space-y-2">
                <Label>Seats Filled / Enrolled</Label>
                <Input type="number" required value={formData.enrolled} onChange={e => setFormData({...formData, enrolled: parseInt(e.target.value)})} min={0} />
              </div>
            </div>

            <div className="flex items-center gap-2 pt-4 border-t">
              <input type="checkbox" id="isActive" checked={formData.isActive} onChange={e => setFormData({...formData, isActive: e.target.checked})} className="w-4 h-4 rounded border-gray-300 text-primary" />
              <Label htmlFor="isActive" className="cursor-pointer font-medium">Open for admission</Label>
            </div>

            <div className="flex justify-end gap-3 pt-4">
              <Button type="button" variant="outline" onClick={handleCancel}>Cancel</Button>
              <Button type="submit">Save Batch Schedule</Button>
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
                  <th className="px-6 py-4">Batch Details</th>
                  <th className="px-6 py-4">Schedule</th>
                  <th className="px-6 py-4 text-center">Seats</th>
                  <th className="px-6 py-4 text-center">Status</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {batches.map(b => (
                  <tr key={b._id} className="border-b hover:bg-gray-50/50">
                    <td className="px-6 py-4">
                      <div className="font-bold text-gray-900 truncate max-w-xs">{b.courseId?.title || "Unknown Course"}</div>
                      <div className="text-xs font-semibold text-primary mt-1 px-2 py-0.5 bg-primary/10 rounded-full inline-block">{b.name}</div>
                      <div className="text-xs text-gray-500 mt-1 capitalize">{b.mode}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-1"><Calendar size={12} className="text-gray-400" /> <span className="font-medium text-gray-800">{new Date(b.startDate).toLocaleDateString()}</span></div>
                      <div className="flex items-center gap-1 mt-1 text-xs"><Clock size={12} className="text-gray-400" /> {b.timing}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-col items-center justify-center">
                        <div className="flex items-center gap-1 font-bold text-gray-700">
                          <Users size={14} className={b.enrolled >= b.capacity ? "text-danger" : "text-gray-400"} />
                          {b.enrolled} / {b.capacity}
                        </div>
                        <div className="text-xs text-gray-400 mt-0.5">{b.capacity - b.enrolled} available</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <button onClick={() => handleToggleActive(b._id, b.isActive)} className="focus:outline-none">
                        {b.isActive ? <CheckCircle2 className="text-success mx-auto" size={20} /> : <XCircle className="text-gray-400 mx-auto" size={20} />}
                      </button>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Button variant="outline" size="sm" className="h-8 w-8 p-0" onClick={() => handleEdit(b)}>
                          <Pencil size={14} className="text-gray-600" />
                        </Button>
                        <Button variant="outline" size="sm" className="h-8 w-8 p-0 border-danger/20 hover:bg-danger/10 text-danger" onClick={() => handleDelete(b._id)}>
                          <Trash2 size={14} />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
                {batches.length === 0 && (
                  <tr>
                    <td colSpan={5} className="text-center py-8 text-gray-500 italic">No batches found. Schedule your first batch!</td>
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
