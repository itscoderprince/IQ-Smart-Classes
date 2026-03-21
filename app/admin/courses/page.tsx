import connectDB from "@/lib/db";
import Course from "@/lib/models/Course";
import CoursesManager from "@/components/admin/CoursesManager";

export const revalidate = 0;

export default async function CoursesPage() {
  await connectDB();
  
  const coursesRaw = await Course.find().sort({ createdAt: -1 }).lean();
  
  const courses = coursesRaw.map((c: any) => ({
    ...c,
    _id: c._id.toString(),
    createdAt: c.createdAt.toISOString(),
  }));

  return <CoursesManager initialData={courses} />;
}
