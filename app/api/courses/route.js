import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Course from "@/lib/models/Course";

export async function GET() {
  try {
    await connectDB();
    const courses = await Course.find({ isActive: true })
      .select('title slug')
      .sort({ order: 1 })
      .lean();
    
    return NextResponse.json({ 
      success: true, 
      courses: courses.map(c => ({ 
        ...c, 
        _id: c._id.toString() 
      })) 
    });
  } catch (error) {
    console.error("Public courses fetch error:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
