import PageHeader from "@/components/shared/PageHeader";
import connectDB from "@/lib/db";
import Blog from "@/lib/models/Blog";
import BlogCard from "@/components/blog/BlogCard";

export default async function BlogPage() {
  await connectDB();
  const blogsRaw = await Blog.find({ published: true }).sort({ publishedAt: -1 }).lean();
  
  const blogs = blogsRaw.map((blog: any) => ({
    ...blog,
    _id: blog._id.toString(),
    publishedAt: blog.publishedAt?.toISOString(),
    createdAt: blog.createdAt.toISOString(),
    updatedAt: blog.updatedAt.toISOString(),
  }));

  return (
    <>
      <PageHeader 
        title="Learning Resources & Tips" 
        subtitle="Insights, tutorials, and success stories to help you level up your career."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Blog" }]}
      />
      <section className="py-16 bg-gray-50 flex-1">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogs.length > 0 ? (
              blogs.map((blog) => (
                <BlogCard key={blog._id} blog={blog} />
              ))
            ) : (
              <p className="text-gray-500 italic col-span-full text-center py-10">No blog posts available at the moment.</p>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
