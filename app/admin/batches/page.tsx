import connectDB from "@/lib/db";
import Batch from "@/lib/models/Batch";
import Course from "@/lib/models/Course";
import BatchesManager from "@/components/admin/BatchesManager";

export const revalidate = 0;

export default async function BatchesPage() {
  await connectDB();
  
  const [batchesRaw, coursesRaw] = await Promise.all([
    Batch.find().populate("courseId", "title slug").sort({ startDate: -1 }).lean(),
    Course.find({}, { title: 1 }).sort({ title: 1 }).lean()
  ]);
  
  const batches = batchesRaw.map((b: any) => ({
    ...b,
    _id: b._id.toString(),
    courseId: b.courseId ? {
      ...b.courseId,
      _id: b.courseId._id.toString()
    } : null,
    startDate: b.startDate.toISOString(),
    createdAt: b.createdAt.toISOString(),
  }));

  const courses = coursesRaw.map((c: any) => ({
    ...c,
    _id: c._id.toString(),
  }));

  return <BatchesManager initialData={batches} courses={courses} />;
}
