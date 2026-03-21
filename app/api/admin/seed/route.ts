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
    // Only allow seeding in development or if an admin is logged in
    const session = await getServerSession(authOptions);
    if (!session && process.env.NODE_ENV === "production") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await connectDB();

    // 1. Seed Admin User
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

    // 2. Seed Mock Courses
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

    // 3. Seed Mock Placements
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

    return NextResponse.json({ success: true, message: "Database seeded successfully" });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
