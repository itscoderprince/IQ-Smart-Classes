import PageHeader from "@/components/shared/PageHeader";
import connectDB from "@/lib/db";
import Placement from "@/lib/models/Placement";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import CtaBanner from "@/components/home/CtaBanner";

export const revalidate = 60; // Revalidate at most every 60 seconds

export default async function StudentsCornerPage() {
  await connectDB();
  const placementsRaw = await Placement.find({ isActive: true }).sort({ order: 1 }).lean();
  
  const placements = placementsRaw.map((p: any) => ({
    ...p,
    _id: p._id.toString(),
  }));

  return (
    <>
      <PageHeader 
        title="Students Corner" 
        subtitle="Celebrating the success stories of our bright students who transformed their careers with us."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Students Corner" }]}
      />
      
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">Our Star Placements</h2>
            <div className="h-1 w-20 bg-primary mx-auto mb-4 rounded"></div>
            <p className="text-lg text-text-muted max-w-2xl mx-auto">Meet the individuals who believed in themselves and landed great jobs across various industries.</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
            {placements.length > 0 ? (
              placements.map((p) => (
                <div key={p._id} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col items-center text-center hover:-translate-y-1 transition-transform duration-300">
                  <div className="w-24 h-24 bg-gray-200 rounded-full mb-4 border-4 border-white shadow-md flex items-center justify-center text-gray-500 overflow-hidden relative">
                    {p.imageUrl ? (
                      <img src={p.imageUrl} alt={p.name} className="object-cover w-full h-full" />
                    ) : (
                      <span className="text-sm">Photo</span>
                    )}
                  </div>
                  <h4 className="font-bold text-lg text-text-primary mb-1">{p.name}</h4>
                  <p className="text-primary font-medium text-sm mb-1">{p.role}</p>
                  <p className="text-text-muted text-sm">{p.company}</p>
                </div>
              ))
            ) : (
              <p className="text-gray-500 italic col-span-full">Placement records will appear here.</p>
            )}
          </div>
        </div>
      </section>

      <TestimonialsSection />
      
      <CtaBanner />
    </>
  );
}
