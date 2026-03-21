import connectDB from "@/lib/db";
import Enquiry from "@/lib/models/Enquiry";
import Blog from "@/lib/models/Blog";
import Course from "@/lib/models/Course";
import Batch from "@/lib/models/Batch";
import StatsCard from "@/components/admin/StatsCard";
import { MessageSquare, FileText, MonitorPlay, CalendarDays } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const revalidate = 0; // Dynamic component

export default async function AdminDashboard() {
  await connectDB();

  const [totalEnquiries, newEnquiries, totalBlogs, activeCourses, activeBatches] = await Promise.all([
    Enquiry.countDocuments(),
    Enquiry.countDocuments({ status: "new" }),
    Blog.countDocuments(),
    Course.countDocuments({ isActive: true }),
    Batch.countDocuments({ isActive: true }),
  ]);

  const recentEnquiries = await Enquiry.find()
    .sort({ createdAt: -1 })
    .limit(5)
    .lean();

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Dashboard Overview</h1>
          <p className="text-gray-500 text-sm">Welcome back to the admin portal.</p>
        </div>
        <div className="flex gap-2 isolate">
          <Link href="/admin/blogs">
            <Button variant="outline" className="shadow-sm">+ New Blog</Button>
          </Link>
          <Link href="/admin/courses">
            <Button variant="outline" className="shadow-sm">+ New Course</Button>
          </Link>
          <Link href="/admin/batches">
            <Button variant="outline" className="shadow-sm">+ New Batch</Button>
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard 
          title="Total Enquiries" 
          value={totalEnquiries} 
          icon={<MessageSquare size={24} />} 
          trend={`${newEnquiries} New`} 
          trendUp={newEnquiries > 0} 
        />
        <StatsCard 
          title="Total Blogs" 
          value={totalBlogs} 
          icon={<FileText size={24} />} 
        />
        <StatsCard 
          title="Active Courses" 
          value={activeCourses} 
          icon={<MonitorPlay size={24} />} 
        />
        <StatsCard 
          title="Active Batches" 
          value={activeBatches} 
          icon={<CalendarDays size={24} />} 
        />
      </div>

      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex justify-between items-center">
          <h2 className="text-lg font-bold text-gray-800">Recent Enquiries</h2>
          <Link href="/admin/enquiries" className="text-primary text-sm font-medium hover:underline">
            View All
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left text-gray-500">
            <thead className="text-xs text-gray-700 uppercase bg-gray-50">
              <tr>
                <th className="px-6 py-3">Name</th>
                <th className="px-6 py-3">Phone</th>
                <th className="px-6 py-3">Course</th>
                <th className="px-6 py-3">Date</th>
                <th className="px-6 py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {recentEnquiries.length > 0 ? (
                recentEnquiries.map((enq: any) => (
                  <tr key={enq._id.toString()} className="bg-white border-b hover:bg-gray-50">
                    <td className="px-6 py-4 font-medium text-gray-900">{enq.name}</td>
                    <td className="px-6 py-4">{enq.phone}</td>
                    <td className="px-6 py-4">{enq.course || "N/A"}</td>
                    <td className="px-6 py-4">{new Date(enq.createdAt).toLocaleDateString()}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded text-xs font-medium ${
                        enq.status === 'new' ? 'bg-blue-100 text-blue-800' :
                        enq.status === 'contacted' ? 'bg-yellow-100 text-yellow-800' :
                        enq.status === 'enrolled' ? 'bg-green-100 text-green-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {enq.status.charAt(0).toUpperCase() + enq.status.slice(1)}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="px-6 py-4 text-center italic text-gray-500">
                    No recent enquiries found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
