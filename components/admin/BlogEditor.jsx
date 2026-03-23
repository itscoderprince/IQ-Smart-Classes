"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import Link from "next/link";

const blogSchema = z.object({
  title: z.string().min(5, "Title must be at least 5 characters"),
  slug: z.string().min(3).optional(),
  excerpt: z.string().min(20, "Excerpt must be at least 20 characters").max(300),
  content: z.string().min(50, "Content is too short"),
  coverImage: z.string().url("Must be a valid URL").optional().or(z.literal("")),
  tags: z.string(),
  published: z.boolean().default(false),
});

export default function BlogEditor({ initialData }) {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(blogSchema),
    defaultValues: {
      title: initialData?.title || "",
      slug: initialData?.slug || "",
      excerpt: initialData?.excerpt || "",
      content: initialData?.content || "",
      coverImage: initialData?.coverImage || "",
      tags: initialData?.tags?.join(", ") || "",
      published: initialData?.published || false,
    }
  });

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    try {
      const payload = {
        ...data,
        tags: data.tags.split(",").map(t => t.trim()).filter(Boolean),
      };

      const url = initialData ? `/api/admin/blogs/${initialData._id}` : `/api/admin/blogs`;
      const method = initialData ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        toast.success(initialData ? "Blog updated successfully" : "Blog created successfully");
        router.push("/admin/blogs");
        router.refresh();
      } else {
        const err = await res.json();
        toast.error(err.error || "Failed to save blog");
      }
    } catch (error) {
      toast.error("An error occurred");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 md:p-8">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="title">Post Title</Label>
              <Input id="title" {...register("title")} placeholder="Enter an engaging title..." />
              {errors.title && <p className="text-sm text-red-500">{errors.title.message}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="slug">Custom Slug (Optional)</Label>
              <Input id="slug" {...register("slug")} placeholder="e.g., tally-prime-tips (auto-generated if empty)" />
              {errors.slug && <p className="text-sm text-red-500">{errors.slug.message}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="coverImage">Cover Image URL</Label>
              <Input id="coverImage" {...register("coverImage")} placeholder="https://example.com/image.jpg" />
              {errors.coverImage && <p className="text-sm text-red-500">{errors.coverImage.message}</p>}
              <p className="text-xs text-gray-400">Later, you can use Cloudinary to upload images and paste URL here.</p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="tags">Tags (Comma separated)</Label>
              <Input id="tags" {...register("tags")} placeholder="Excel, Tally, Career" />
            </div>
            
            <div className="flex items-center gap-2">
              <input type="checkbox" id="published" {...register("published")} className="w-4 h-4 text-primary rounded border-gray-300" />
              <Label htmlFor="published" className="font-normal cursor-pointer">Publish immediately</Label>
            </div>
          </div>

          <div className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="excerpt">Excerpt (Short description)</Label>
              <Textarea id="excerpt" {...register("excerpt")} rows={4} placeholder="A brief summary of what this post is about..." />
              {errors.excerpt && <p className="text-sm text-red-500">{errors.excerpt.message}</p>}
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between items-end">
            <Label htmlFor="content">Markdown Content</Label>
            <span className="text-xs text-gray-500">Supports standard Markdown formatting</span>
          </div>
          <Textarea 
            id="content" 
            {...register("content")} 
            rows={20} 
            className="font-mono text-sm leading-relaxed"
            placeholder="# Introduction\n\nStart writing your post here..." 
          />
          {errors.content && <p className="text-sm text-red-500">{errors.content.message}</p>}
        </div>

        <div className="flex justify-end gap-4 pt-4 border-t border-gray-100">
          <Link href="/admin/blogs">
            <Button variant="outline" type="button">Cancel</Button>
          </Link>
          <Button type="submit" disabled={isSubmitting} className="min-w-[120px]">
            {isSubmitting ? "Saving..." : (initialData ? "Update Post" : "Create Post")}
          </Button>
        </div>
      </form>
    </div>
  );
}
