import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Calendar, User } from "lucide-react";
import connectDB from "@/lib/db";
import Blog from "@/lib/models/Blog";
import { MDXRemote } from "next-mdx-remote/rsc";

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  
  await connectDB();
  const blogRaw = await Blog.findOne({ slug, published: true }).lean();
  
  if (!blogRaw) {
    notFound();
  }

  const blog = {
    ...blogRaw,
    _id: blogRaw._id.toString(),
  };

  const formattedDate = blog.publishedAt 
    ? new Date(blog.publishedAt).toLocaleDateString("en-US", { year: 'numeric', month: 'long', day: 'numeric' })
    : new Date(blog.createdAt).toLocaleDateString("en-US", { year: 'numeric', month: 'long', day: 'numeric' });

  return (
    <article className="pb-16 bg-white min-h-screen">
      {/* Hero Section of Blog */}
      <div className="w-full h-[40vh] md:h-[50vh] bg-gray-900 relative">
        {blog.coverImage ? (
          <img src={blog.coverImage} alt={blog.title} className="w-full h-full object-cover opacity-50" />
        ) : (
          <div className="w-full h-full bg-primary/20 flex items-center justify-center opacity-50"></div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/40 to-transparent"></div>
        
        <div className="absolute bottom-0 left-0 w-full p-6 md:p-12 mb-4">
          <div className="container mx-auto px-4 max-w-4xl">
            <Link href="/blog" className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-6 font-medium text-sm transition-colors">
              <ArrowLeft size={16} /> Back to Blog
            </Link>
            <div className="flex gap-2 mb-4">
              {blog.tags?.map((tag: string, idx: number) => (
                <span key={idx} className="bg-accent text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                  {tag}
                </span>
              ))}
            </div>
            <h1 className="text-3xl md:text-5xl lg:text-5xl font-bold text-white leading-tight text-balance">
              {blog.title}
            </h1>
            <div className="flex flex-wrap items-center gap-6 mt-6 text-white/80 text-sm font-medium">
              <div className="flex items-center gap-2">
                <User size={16} /> {blog.author}
              </div>
              <div className="flex items-center gap-2">
                <Calendar size={16} /> {formattedDate}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 mt-12 md:mt-16 outline-none">
        <div className="max-w-3xl mx-auto prose prose-blue prose-lg md:prose-xl">
          <MDXRemote source={blog.content} />
        </div>
      </div>
    </article>
  );
}
