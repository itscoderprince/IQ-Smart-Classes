"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

export default function EnquiryTable({ initialData }) {
  const [data, setData] = useState(initialData);
  const [loadingId, setLoadingId] = useState(null);
  const router = useRouter();

  const handleStatusChange = async (id, newStatus) => {
    setLoadingId(id);
    try {
      const res = await fetch(`/api/admin/enquiries/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });

      if (res.ok) {
        toast.success("Status updated");
        setData((prev) => 
          prev.map((item) => item._id === id ? { ...item, status: newStatus } : item)
        );
        router.refresh();
      } else {
        toast.error("Failed to update status");
      }
    } catch (err) {
      toast.error("An error occurred");
    } finally {
      setLoadingId(null);
    }
  };

  const handleExport = () => {
    const headers = ["Name,Phone,Email,Course,Source,Status,Date"];
    const rows = data.map(enq => 
      `"${enq.name}","${enq.phone}","${enq.email || ''}","${enq.course || ''}","${enq.source}","${enq.status}","${new Date(enq.createdAt).toLocaleDateString()}"`
    );
    const csvContent = "data:text/csv;charset=utf-8," + [headers, ...rows].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `enquiries_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <Button onClick={handleExport} variant="outline" className="bg-white">
          Export to CSV
        </Button>
      </div>
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left text-gray-600">
            <thead className="text-xs text-gray-700 uppercase bg-gray-50 border-b">
              <tr>
                <th className="px-6 py-4">Name</th>
                <th className="px-6 py-4">Phone / Email</th>
                <th className="px-6 py-4">Course</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Date</th>
              </tr>
            </thead>
            <tbody>
              {data.map((enq) => (
                <tr key={enq._id} className="border-b hover:bg-gray-50/50">
                  <td className="px-6 py-4 font-medium text-gray-900 border-l-4 border-l-transparent">
                    {enq.name}
                    <div className="text-xs text-gray-400 font-normal mt-1 flex items-center gap-1">
                      Src: {enq.source}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div>{enq.phone}</div>
                    <div className="text-xs text-gray-500">{enq.email || "-"}</div>
                  </td>
                  <td className="px-6 py-4">{enq.course || "Not specified"}</td>
                  <td className="px-6 py-4">
                    <select 
                      value={enq.status}
                      disabled={loadingId === enq._id}
                      onChange={(e) => handleStatusChange(enq._id, e.target.value)}
                      className={`text-xs font-semibold px-2 py-1 rounded border outline-none ${
                        enq.status === 'new' ? 'bg-blue-50 text-blue-700 border-blue-200' :
                        enq.status === 'contacted' ? 'bg-yellow-50 text-yellow-700 border-yellow-200' :
                        enq.status === 'enrolled' ? 'bg-green-50 text-green-700 border-green-200' :
                        'bg-gray-50 text-gray-700 border-gray-200'
                      }`}
                    >
                      <option value="new">New</option>
                      <option value="contacted">Contacted</option>
                      <option value="enrolled">Enrolled</option>
                      <option value="closed">Closed</option>
                    </select>
                  </td>
                  <td className="px-6 py-4 text-gray-500 whitespace-nowrap">
                    {new Date(enq.createdAt).toLocaleDateString()}
                  </td>
                </tr>
              ))}
              {data.length === 0 && (
                <tr>
                  <td colSpan={5} className="text-center py-8 text-gray-500 italic">No enquiries found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
