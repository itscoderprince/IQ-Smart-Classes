"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Trash2, Pencil, CheckCircle2, XCircle } from "lucide-react";
import { toast } from "sonner";

export default function CoursesManager({ initialData }) {
  const [courses, setCourses] = useState(initialData);
  const [isEditing, setIsEditing] = useState(null);
  const [formData, setFormData] = useState({ 
    title: "", slug: "", description: "", shortDescription: "", duration: "", fee: "", imageUrl: "", isActive: true 
  });
  const router = useRouter();

  const handleEdit = (course) => {
    setIsEditing(course._id);
    setFormData({ 
      title: course.title, 
      slug: course.slug || "",
      description: course.description, 
      shortDescription: course.shortDescription || "", 
      duration: course.duration, 
      fee: course.fee || "", 
      imageUrl: course.imageUrl || "", 
      isActive: course.isActive 
    });
  };

  const handleCancel = () => {
    setIsEditing(null);
    setFormData({ title: "", slug: "", description: "", shortDescription: "", duration: "", fee: "", imageUrl: "", isActive: true });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const url = isEditing === "new" ? "/api/admin/courses" : `/api/admin/courses/${isEditing}`;
      const method = isEditing === "new" ? "POST" : "PUT";
      
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        const { data } = await res.json();
        toast.success(`Course ${isEditing === 'new' ? 'added' : 'updated'}`);
        if (isEditing === "new") {
          setCourses([...courses, data]);
        } else {
          setCourses(courses.map(c => c._id === isEditing ? data : c));
        }
        handleCancel();
        router.refresh();
      } else {
        toast.error("Failed to save course");
      }
    } catch (err) {
      toast.error("An error occurred");
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this course? Note: this won't delete associated batches automatically.")) return;
    try {
      const res = await fetch(`/api/admin/courses/${id}`, { method: "DELETE" });
      if (res.ok) {
        toast.success("Course deleted");
        setCourses(courses.filter(c => c._id !== id));
        router.refresh();
      }
    } catch (err) {
      toast.error("Failed to delete course");
    }
  };

  const handleToggleActive = async (id, current) => {
    try {
      const res = await fetch(`/api/admin/courses/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isActive: !current }),
      });
      if (res.ok) {
        setCourses(courses.map(c => c._id === id ? { ...c, isActive: !current } : c));
        router.refresh();
      }
    } catch (err) { /* ignore */ }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center bg-white p-4 rounded-xl shadow-sm border border-gray-100">
        <div>
          <h1 className="text-xl font-bold text-gray-800">Courses Manager</h1>
          <p className="text-sm text-gray-500">Manage all institute courses and curriculum details.</p>
        </div>
        {!isEditing && (
          <Button onClick={() => setIsEditing("new")} className="bg-primary hover:bg-primary-dark text-white">
            + Add Course
          </Button>
        )}
      </div>

      {isEditing && (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h2 className="text-lg font-bold mb-4 border-b pb-2">{isEditing === "new" ? "Create New Course" : "Edit Course"}</h2>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label>Course Title</Label>
                <Input required value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} />
              </div>
              <div className="space-y-2">
                <Label>Slug (Optional)</Label>
                <Input value={formData.slug} onChange={e => setFormData({...formData, slug: e.target.value})} placeholder="Auto-generated if empty" />
              </div>
              <div className="space-y-2">
                <Label>Short Description</Label>
                <Input required value={formData.shortDescription} onChange={e => setFormData({...formData, shortDescription: e.target.value})} />
              </div>
              <div className="space-y-2">
                <Label>Duration (e.g. '3 Months')</Label>
                <Input required value={formData.duration} onChange={e => setFormData({...formData, duration: e.target.value})} />
              </div>
              <div className="space-y-2">
                <Label>Fee (e.g. '₹15,000')</Label>
                <Input value={formData.fee} onChange={e => setFormData({...formData, fee: e.target.value})} />
              </div>
              <div className="space-y-2">
                <Label>Image URL (Cover)</Label>
                <Input value={formData.imageUrl} onChange={e => setFormData({...formData, imageUrl: e.target.value})} placeholder="https://..." />
              </div>
            </div>
            
            <div className="space-y-2">
              <Label>Full Description</Label>
              <Textarea rows={4} required value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} />
            </div>

            <div className="flex items-center gap-2">
              <input type="checkbox" id="isActive" checked={formData.isActive} onChange={e => setFormData({...formData, isActive: e.target.checked})} className="w-4 h-4 rounded border-gray-300 text-primary" />
              <Label htmlFor="isActive" className="cursor-pointer font-medium">Publish instantly (Visible on site)</Label>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t">
              <Button type="button" variant="outline" onClick={handleCancel}>Cancel</Button>
              <Button type="submit">Save Course Settings</Button>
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
                  <th className="px-6 py-4">Title / Slug</th>
                  <th className="px-6 py-4">Duration</th>
                  <th className="px-6 py-4">Fee</th>
                  <th className="px-6 py-4 text-center">Active</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {courses.map(c => (
                  <tr key={c._id} className="border-b hover:bg-gray-50/50">
                    <td className="px-6 py-4">
                      <div className="font-bold text-gray-900 truncate max-w-xs">{c.title}</div>
                      <div className="text-xs text-gray-500 font-mono mt-0.5">/{c.slug}</div>
                    </td>
                    <td className="px-6 py-4">{c.duration}</td>
                    <td className="px-6 py-4 font-medium text-emerald-600">{c.fee || "TBA"}</td>
                    <td className="px-6 py-4 text-center">
                      <button onClick={() => handleToggleActive(c._id, c.isActive)} className="focus:outline-none">
                        {c.isActive ? <CheckCircle2 className="text-success mx-auto" size={20} /> : <XCircle className="text-gray-400 mx-auto" size={20} />}
                      </button>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Button variant="outline" size="sm" className="h-8 w-8 p-0" onClick={() => handleEdit(c)}>
                          <Pencil size={14} className="text-gray-600" />
                        </Button>
                        <Button variant="outline" size="sm" className="h-8 w-8 p-0 border-danger/20 hover:bg-danger/10 text-danger" onClick={() => handleDelete(c._id)}>
                          <Trash2 size={14} />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
                {courses.length === 0 && (
                  <tr>
                    <td colSpan={5} className="text-center py-8 text-gray-500 italic">No courses found. Add your first course!</td>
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
