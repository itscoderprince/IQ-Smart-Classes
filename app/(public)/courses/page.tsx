import PageHeader from "@/components/shared/PageHeader";
import CourseCard from "@/components/courses/CourseCard";
import connectDB from "@/lib/db";
import Course from "@/lib/models/Course";

export default async function CoursesPage() {
  await connectDB();
  const coursesRaw = await Course.find({ isActive: true }).sort({ order: 1 }).lean();
  
  // Transform data for serialization
  const courses = coursesRaw.map((course: any) => ({
    _id: course._id.toString(),
    title: course.title,
    slug: course.slug,
    description: course.description,
    duration: course.duration,
    fee: course.fee,
    hasActiveBatch: true, // we'll fetch real batches later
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
          {/* <div className="flex gap-4 mb-8 overflow-x-auto pb-4">
            <button className="px-6 py-2 bg-primary text-white rounded-full font-medium text-sm whitespace-nowrap">All</button>
            <button className="px-6 py-2 bg-white text-gray-600 border rounded-full font-medium text-sm hover:bg-gray-50 whitespace-nowrap">Computer</button>
            <button className="px-6 py-2 bg-white text-gray-600 border rounded-full font-medium text-sm hover:bg-gray-50 whitespace-nowrap">Accounting</button>
          </div> */}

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
