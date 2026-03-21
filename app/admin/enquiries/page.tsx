import connectDB from "@/lib/db";
import Enquiry from "@/lib/models/Enquiry";
import EnquiryTable from "@/components/admin/EnquiryTable";

export const revalidate = 0;

export default async function EnquiriesManagerPage() {
  await connectDB();
  
  const enquiriesRaw = await Enquiry.find().sort({ createdAt: -1 }).lean();
  
  const enquiries = enquiriesRaw.map((enq: any) => ({
    ...enq,
    _id: enq._id.toString(),
    createdAt: enq.createdAt.toISOString()
  }));

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Enquiries Manager</h1>
          <p className="text-gray-500 text-sm mt-1">Manage and track student leads.</p>
        </div>
      </div>

      <EnquiryTable initialData={enquiries} />
    </div>
  );
}
