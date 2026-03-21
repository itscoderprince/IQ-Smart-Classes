import connectDB from "@/lib/db";
import Placement from "@/lib/models/Placement";
import PlacementsManager from "@/components/admin/PlacementsManager";

export const revalidate = 0;

export default async function PlacementsPage() {
  await connectDB();
  
  const placementsRaw = await Placement.find().sort({ order: 1, createdAt: -1 }).lean();
  
  const placements = placementsRaw.map((p: any) => ({
    ...p,
    _id: p._id.toString(),
    createdAt: p.createdAt.toISOString(),
  }));

  return <PlacementsManager initialData={placements} />;
}
