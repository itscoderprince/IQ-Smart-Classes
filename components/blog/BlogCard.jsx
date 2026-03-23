import Link from 'next/link';
import { Calendar, User } from 'lucide-react';

export default function BlogCard({ blog }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-all group">
      <div className="aspect-[16/9] bg-gray-200 relative overflow-hidden">
        {blog.coverImage ? (
          <img src={blog.coverImage} alt={blog.title} className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300" />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-primary/10 text-primary font-medium">IQ The Smart Class</div>
        )}
        {blog.tags && blog.tags[0] && (
          <span className="absolute top-4 left-4 bg-accent text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm">
            {blog.tags[0]}
          </span>
        )}
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-text-primary mb-3 line-clamp-2 group-hover:text-primary transition-colors">
          <Link href={`/blog/${blog.slug}`}>
            {blog.title}
          </Link>
        </h3>
        <p className="text-text-muted text-sm mb-4 line-clamp-3">{blog.excerpt}</p>
        
        <div className="flex items-center justify-between text-xs text-gray-500 pt-4 border-t border-gray-100">
          <div className="flex items-center gap-1">
            <User size={14} /> {blog.author}
          </div>
          <div className="flex items-center gap-1">
            <Calendar size={14} /> {blog.publishedAt ? new Date(blog.publishedAt).toLocaleDateString() : new Date(blog.createdAt).toLocaleDateString()}
          </div>
        </div>
      </div>
    </div>
  );
}
