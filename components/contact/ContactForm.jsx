"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { useState, useEffect } from "react";

const enquirySchema = z.object({
  name: z.string().min(2, "Name is required"),
  phone: z.string().regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number"),
  email: z.string().email().optional().or(z.literal("")),
  course: z.string().optional(),
  message: z.string().max(500).optional(),
});

export default function ContactForm() {
  const [courses, setCourses] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { register, handleSubmit, formState: { errors }, reset } = useForm({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      course: "",
      message: "",
    }
  });

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const res = await fetch("/api/courses");
        if (res.ok) {
          const data = await res.json();
          setCourses(data.courses || []);
        }
      } catch (err) {
        console.error("Failed to fetch courses:", err);
      }
    };
    fetchCourses();
  }, []);

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, source: "contact-page" }),
      });

      if (res.ok) {
        toast.success("Enquiry sent successfully!", {
          description: "Our team will contact you shortly.",
        });
        reset();
      } else {
        toast.error("Failed to send enquiry", {
          description: "Please try again later or contact us directly on WhatsApp.",
        });
      }
    } catch (error) {
      toast.error("An error occurred", {
        description: "Please check your network and try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="space-y-2">
        <label className="text-sm font-medium text-gray-700">Full Name</label>
        <input 
          {...register("name")}
          placeholder="e.g. Rahul Sharma" 
          className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/50" 
        />
        {errors.name && <p className="text-sm text-red-500 mt-1">{errors.name.message}</p>}
      </div>
      
      <div className="grid sm:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700">Phone Number</label>
          <input 
            {...register("phone")}
            type="tel" 
            placeholder="10-digit mobile number" 
            className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/50" 
          />
          {errors.phone && <p className="text-sm text-red-500 mt-1">{errors.phone.message}</p>}
        </div>
        
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700">Email Address (Optional)</label>
          <input 
            {...register("email")}
            type="email" 
            placeholder="rahul@example.com" 
            className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/50" 
          />
          {errors.email && <p className="text-sm text-red-500 mt-1">{errors.email.message}</p>}
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-gray-700">Course of Interest</label>
        <select 
          {...register("course")}
          className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/50 bg-white"
        >
          <option value="">Select a course...</option>
          {courses.map(course => (
            <option key={course.slug} value={course.title}>{course.title}</option>
          ))}
          <option value="Not Sure - Need Guidance">Not Sure - Need Guidance</option>
        </select>
        {errors.course && <p className="text-sm text-red-500 mt-1">{errors.course.message}</p>}
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-gray-700">Message (Optional)</label>
        <textarea 
          {...register("message")}
          placeholder="Any specific questions or batch timing preferences?" 
          rows={4} 
          className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/50"
        ></textarea>
        {errors.message && <p className="text-sm text-red-500 mt-1">{errors.message.message}</p>}
      </div>

      <Button type="submit" disabled={isSubmitting} className="w-full md:w-auto bg-primary hover:bg-primary-dark text-white px-8 py-6 text-lg rounded-full">
        {isSubmitting ? "Sending..." : "Send Enquiry"}
      </Button>
    </form>
  );
}
