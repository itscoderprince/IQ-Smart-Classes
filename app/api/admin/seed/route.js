import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import connectDB from "@/lib/db";
import AdminUser from "@/lib/models/AdminUser";
import Course from "@/lib/models/Course";
import Placement from "@/lib/models/Placement";
import bcrypt from "bcryptjs";

export async function POST() {
  try {
    const session = await getServerSession(authOptions);
    if (!session && process.env.NODE_ENV === "production") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await connectDB();

    const adminEmail = process.env.ADMIN_EMAIL || "admin@example.com";
    const existingAdmin = await AdminUser.findOne({ email: adminEmail });
    
    if (!existingAdmin) {
      const passwordHash = await bcrypt.hash("password123", 10);
      await AdminUser.create({
        name: "Super Admin",
        email: adminEmail,
        password: passwordHash,
      });
      console.log("Admin user created");
    }

    const courseCount = await Course.countDocuments();
    if (courseCount === 0) {
      await Course.create([
        {
          title: "Advanced Tally Prime",
          slug: "advanced-tally-prime",
          shortDescription: "Master accounting with GST, TDS, and advanced features.",
          description: "A comprehensive course designed for aspiring accountants and finance professionals. Learn everything from basic voucher entry to complex GST filing and inventory management.",
          duration: "3 Months",
          fee: "₹12,000",
          isActive: true,
          syllabus: ["Introduction to Accounting", "Tally ERP 9 vs Tally Prime", "Ledgers and Groups", "GST Configuration and Filing", "Payroll Management"],
          careerPaths: ["Accountant", "Tax Consultant", "Financial Analyst"]
        },
        {
          title: "Full Stack Web Development",
          slug: "full-stack-web-development",
          shortDescription: "Learn React, Next.js, and Node.js to build modern web apps.",
          description: "Become a proficient full-stack developer. This bootcamp covers frontend technologies like HTML, CSS, React, and Next.js, alongside backend skills with Node.js and MongoDB.",
          duration: "6 Months",
          fee: "₹35,000",
          isActive: true,
          syllabus: ["HTML, CSS & JavaScript", "React Fundamentals", "Next.js App Router", "Node.js & Express API", "MongoDB & Mongoose"],
          careerPaths: ["Frontend Developer", "Backend Engineer", "Full Stack Developer"]
        }
      ]);
      console.log("Mock courses created");
    }

    const placementCount = await Placement.countDocuments();
    if (placementCount === 0) {
      await Placement.create([
        {
          name: "Amit Kumar",
          role: "Senior Accountant",
          company: "Ernst & Young",
          isActive: true,
          order: 1
        },
        {
          name: "Priya Sharma",
          role: "Frontend Developer",
          company: "TCS",
          isActive: true,
          order: 2
        }
      ]);
      console.log("Mock placements created");
    }

    const blogCount = await Blog.countDocuments();
    if (blogCount === 0) {
      await Blog.create([
        {
          title: "Future of Web Development in 2026",
          slug: "future-of-web-development-2026",
          excerpt: "Exploring the impact of AI and modern frameworks on the web development landscape.",
          content: "# Future of Web Development\n\nAI is transforming how we build apps. Next.js 16 and React 19 are at the forefront...",
          author: "Rajesh Kumar",
          tags: ["Web Dev", "Trends", "AI"],
          published: true,
          publishedAt: new Date()
        },
        {
          title: "Why Tally Prime is Essential for Modern Business",
          slug: "why-tally-prime-is-essential",
          excerpt: "Learn how Tally Prime simplifies accounting and GST compliance for small to large enterprises.",
          content: "# Mastering Tally Prime\n\nTally Prime has revolutionized business management...",
          author: "Sanjay Gupta",
          tags: ["Accounting", "Business", "GST"],
          published: true,
          publishedAt: new Date()
        }
      ]);
      console.log("Mock blogs created");
    }

    const courses = await Course.find();
    const batchCount = await Batch.countDocuments();
    if (batchCount === 0 && courses.length > 0) {
      await Batch.create([
        {
          courseId: courses[0]._id,
          startDate: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000),
          timing: "10:00 AM - 12:00 PM (Morning)",
          mode: "Offline",
          seats: 12
        },
        {
          courseId: courses[1]._id,
          startDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
          timing: "4:00 PM - 6:00 PM (Evening)",
          mode: "Hybrid",
          seats: 8
        }
      ]);
      console.log("Mock batches created");
    }

    const enquiryCount = await Enquiry.countDocuments();
    if (enquiryCount === 0) {
      await Enquiry.create([
        {
          name: "John Doe",
          phone: "9876543210",
          email: "john@example.com",
          course: "Full Stack Web Development",
          message: "I'm interested in the upcoming evening batch.",
          source: "course-page",
          status: "new"
        }
      ]);
      console.log("Mock enquiries created");
    }

    return NextResponse.json({ success: true, message: "Database seeded successfully" });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
