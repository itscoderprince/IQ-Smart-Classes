import BlogEditor from "@/components/admin/BlogEditor";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NewBlogPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/admin/blogs" className="p-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 text-gray-600">
          <ArrowLeft size={20} />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Create New Post</h1>
          <p className="text-gray-500 text-sm mt-1">Write a new blog post in Markdown.</p>
        </div>
      </div>

      <BlogEditor />
    </div>
  );
}
