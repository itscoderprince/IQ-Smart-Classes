"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

const enquirySchema = z.object({
  name: z.string().min(2, "Name is required"),
  phone: z.string().regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number"),
  message: z.string().max(500).optional(),
});

export default function CourseEnquiryForm({ courseTitle }) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { register, handleSubmit, formState: { errors }, reset } = useForm({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      name: "",
      phone: "",
      message: "",
    }
  });

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          ...data, 
          course: courseTitle,
          source: "course-page" 
        }),
      });

      if (res.ok) {
        toast.success("Enquiry sent successfully!", {
          description: "Our enrollment advisor will call you shortly.",
        });
        reset();
      } else {
        toast.error("Failed to send enquiry", {
          description: "Please try again later or contact us on WhatsApp.",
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
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="space-y-1">
        <input 
          {...register("name")}
          placeholder="Full Name" 
          className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/50" 
        />
        {errors.name && <p className="text-xs text-red-500">{errors.name.message}</p>}
      </div>
      <div className="space-y-1">
        <input 
          {...register("phone")}
          type="tel" 
          placeholder="Phone Number" 
          className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/50" 
        />
        {errors.phone && <p className="text-xs text-red-500">{errors.phone.message}</p>}
      </div>
      <div className="space-y-1">
        <textarea 
          {...register("message")}
          placeholder="Message (Optional)" 
          rows={3} 
          className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/50"
        ></textarea>
        {errors.message && <p className="text-xs text-red-500">{errors.message.message}</p>}
      </div>
      <Button type="submit" disabled={isSubmitting} className="w-full bg-accent hover:bg-accent-dark text-white py-6">
        {isSubmitting ? "Sending..." : "Request Info"}
      </Button>
    </form>
  );
}
