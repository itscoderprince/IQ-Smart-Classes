import connectDB from "@/lib/db";
import Blog from "@/lib/models/Blog";
import BlogEditor from "@/components/admin/BlogEditor";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { notFound } from "next/navigation";

export default async function EditBlogPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  
  await connectDB();
  const blogRaw = await Blog.findById(id).lean();
  
  if (!blogRaw) {
    notFound();
  }

  const blog = {
    ...blogRaw,
    _id: blogRaw._id.toString(),
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/admin/blogs" className="p-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 text-gray-600">
          <ArrowLeft size={20} />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Edit Post</h1>
          <p className="text-gray-500 text-sm mt-1">Update your existing blog post.</p>
        </div>
      </div>

      <BlogEditor initialData={blog} />
    </div>
  );
}
