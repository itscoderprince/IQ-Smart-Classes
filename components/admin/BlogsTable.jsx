"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Pencil, Trash2, Globe, FileDiff } from "lucide-react";
import { toast } from "sonner";

export default function BlogsTable({ initialData }) {
  const [blogs, setBlogs] = useState(initialData);
  const router = useRouter();

  const handleTogglePublish = async (id, currentStatus) => {
    try {
      const res = await fetch(`/api/admin/blogs/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          published: !currentStatus, 
          publishedAt: !currentStatus ? new Date().toISOString() : null 
        }),
      });
      if (res.ok) {
        toast.success("Status updated");
        setBlogs(blogs.map(b => b._id === id ? { ...b, published: !currentStatus } : b));
        router.refresh();
      }
    } catch (err) {
      toast.error("Failed to update status");
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this blog post?")) return;
    try {
      const res = await fetch(`/api/admin/blogs/${id}`, { method: "DELETE" });
      if (res.ok) {
        toast.success("Blog deleted");
        setBlogs(blogs.filter(b => b._id !== id));
        router.refresh();
      }
    } catch (err) {
      toast.error("Failed to delete blog");
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left text-gray-600">
          <thead className="text-xs text-gray-700 uppercase bg-gray-50 border-b">
            <tr>
              <th className="px-6 py-4">Title</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4">Date</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {blogs.map((blog) => (
              <tr key={blog._id} className="border-b hover:bg-gray-50/50">
                <td className="px-6 py-4 font-medium text-gray-900 border-l-4 border-l-transparent max-w-xs truncate">
                  {blog.title}
                  <div className="text-xs text-gray-400 font-normal mt-1">/{blog.slug}</div>
                </td>
                <td className="px-6 py-4">
                  <button 
                    onClick={() => handleTogglePublish(blog._id, blog.published)}
                    className={`flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-semibold hover:opacity-80 transition-opacity ${
                      blog.published ? 'bg-green-50 text-green-700 border border-green-200' : 'bg-gray-100 text-gray-600 border border-gray-200'
                    }`}
                  >
                    {blog.published ? <Globe size={14} /> : <FileDiff size={14} />}
                    {blog.published ? 'Published' : 'Draft'}
                  </button>
                </td>
                <td className="px-6 py-4 text-gray-500 whitespace-nowrap">
                  {new Date(blog.createdAt).toLocaleDateString()}
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <Link href={`/admin/blogs/${blog._id}/edit`}>
                      <Button variant="outline" size="sm" className="h-8 w-8 p-0">
                        <Pencil size={14} className="text-gray-600" />
                      </Button>
                    </Link>
                    <Button variant="outline" size="sm" className="h-8 w-8 p-0 border-danger/20 hover:bg-danger/10" onClick={() => handleDelete(blog._id)}>
                      <Trash2 size={14} className="text-danger" />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
            {blogs.length === 0 && (
              <tr>
                <td colSpan={4} className="text-center py-8 text-gray-500 italic">No blog posts found. Create one!</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
