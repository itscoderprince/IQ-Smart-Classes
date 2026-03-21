import { notFound } from "next/navigation";
import PageHeader from "@/components/shared/PageHeader";
import connectDB from "@/lib/db";
import Course from "@/lib/models/Course";
import Batch from "@/lib/models/Batch";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Clock, IndianRupee } from "lucide-react";

export default async function CourseDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  
  await connectDB();
  const courseRaw = await Course.findOne({ slug }).lean();
  
  if (!courseRaw) {
    notFound();
  }

  const course = {
    ...courseRaw,
    _id: courseRaw._id.toString(),
  };

  const batchesRaw = await Batch.find({ courseId: course._id, isActive: true }).lean();
  const batches = batchesRaw.map((b: any) => ({
    ...b,
    _id: b._id.toString(),
    courseId: b.courseId.toString(),
    startDate: b.startDate.toISOString(),
  }));

  return (
    <>
      <PageHeader 
        title={course.title}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Courses", href: "/courses" }, { label: course.title }]}
      />
      
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-12">
            
            <div className="lg:col-span-2 space-y-10">
              {/* Overview */}
              <div>
                <h2 className="text-2xl font-bold text-text-primary mb-4 border-b pb-2">Course Overview</h2>
                <p className="text-text-muted leading-relaxed whitespace-pre-line">{course.description}</p>
                <div className="flex gap-6 mt-6 p-4 bg-gray-50 rounded-lg border border-gray-100 flex-wrap">
                  <div className="flex items-center gap-2 font-medium text-gray-700">
                    <Clock className="text-primary w-5 h-5" /> Duration: {course.duration}
                  </div>
                  {course.fee && (
                    <div className="flex items-center gap-2 font-medium text-gray-700">
                      <IndianRupee className="text-primary w-5 h-5" /> Fee: {course.fee}
                    </div>
                  )}
                </div>
              </div>

              {/* Syllabus */}
              {course.syllabus && course.syllabus.length > 0 && (
                <div>
                  <h2 className="text-2xl font-bold text-text-primary mb-4 border-b pb-2">What You Will Learn</h2>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {course.syllabus.map((topic: string, i: number) => (
                      <div key={i} className="flex gap-2 items-start">
                        <CheckCircle2 className="w-5 h-5 text-success shrink-0 mt-0.5" />
                        <span className="text-gray-700">{topic}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Career Paths */}
              {course.careerPaths && course.careerPaths.length > 0 && (
                <div>
                  <h2 className="text-2xl font-bold text-text-primary mb-4 border-b pb-2">Career Opportunities</h2>
                  <div className="flex flex-wrap gap-2">
                    {course.careerPaths.map((path: string, i: number) => (
                      <span key={i} className="px-4 py-2 bg-primary/5 text-primary border border-primary/20 rounded-full text-sm font-medium">
                        {path}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              {/* Enquiry Form Widget */}
              <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 sticky top-24">
                <h3 className="text-xl font-bold text-text-primary mb-4">Interested in this course?</h3>
                <p className="text-sm text-text-muted mb-6">Fill out the form below and our team will get back to you shortly.</p>
                
                {/* Form Placeholder */}
                <form className="space-y-4">
                  <div>
                    <input type="text" placeholder="Full Name" required className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/50" />
                  </div>
                  <div>
                    <input type="tel" placeholder="Phone Number" required className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/50" />
                  </div>
                  <div>
                    <textarea placeholder="Message (Optional)" rows={3} className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/50"></textarea>
                  </div>
                  <Button type="button" className="w-full bg-accent hover:bg-accent-dark text-white py-6">
                    Request Info
                  </Button>
                </form>
              </div>

              {/* Active Batches Widget */}
              {batches.length > 0 && (
                <div className="bg-gray-50 rounded-2xl border border-gray-200 p-6">
                  <h3 className="text-lg font-bold text-text-primary mb-4">Upcoming Batches</h3>
                  <div className="space-y-4">
                    {batches.map((batch: any, i: number) => (
                      <div key={i} className="flex flex-col gap-1 p-3 bg-white border border-gray-100 rounded-lg">
                        <span className="text-sm font-semibold text-primary">{new Date(batch.startDate).toLocaleDateString()}</span>
                        <span className="text-sm text-gray-700 font-medium">{batch.timing}</span>
                        <div className="flex justify-between items-center mt-2">
                          <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">{batch.mode}</span>
                          <span className="text-xs text-success font-medium">{batch.seats} Seats left</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
