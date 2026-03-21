import connectDB from "@/lib/db";
import Blog from "@/lib/models/Blog";
import BlogsTable from "@/components/admin/BlogsTable";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const revalidate = 0;

export default async function BlogsManagerPage() {
  await connectDB();
  const blogsRaw = await Blog.find().sort({ createdAt: -1 }).lean();
  
  const blogs = blogsRaw.map((blog: any) => ({
    ...blog,
    _id: blog._id.toString(),
    createdAt: blog.createdAt.toISOString(),
    publishedAt: blog.publishedAt?.toISOString(),
  }));

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center px-2">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Blogs Manager</h1>
          <p className="text-gray-500 text-sm mt-1">Create, edit, and manage your learning resources.</p>
        </div>
        <Link href="/admin/blogs/new">
          <Button className="shadow-md bg-primary hover:bg-primary-dark text-white">+ New Post</Button>
        </Link>
      </div>

      <BlogsTable initialData={blogs} />
    </div>
  );
}
