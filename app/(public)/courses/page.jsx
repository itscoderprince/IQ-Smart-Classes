import PageHeader from "@/components/shared/PageHeader";
import CourseCard from "@/components/courses/CourseCard";
import connectDB from "@/lib/db";
import Course from "@/lib/models/Course";

export default async function CoursesPage() {
  await connectDB();
  const coursesRaw = await Course.find({ isActive: true }).sort({ order: 1 }).lean();
  
  const courses = coursesRaw.map((course) => ({
    _id: course._id.toString(),
    title: course.title,
    slug: course.slug,
    description: course.description,
    duration: course.duration,
    fee: course.fee,
    hasActiveBatch: true,
  }));

  return (
    <>
      <PageHeader 
        title="Our Job-Oriented Courses" 
        subtitle="Explore our comprehensive range of courses designed to make you industry-ready." 
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Courses" }]}
      />
      
      <section className="py-16 bg-gray-50 flex-1">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {courses.length > 0 ? (
              courses.map((course) => (
                <CourseCard key={course._id} course={course} />
              ))
            ) : (
              <p className="text-gray-500 italic col-span-full">No courses available at the moment. Please check back later.</p>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
