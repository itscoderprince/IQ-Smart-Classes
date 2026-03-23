import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import AdminClientLayout from "./AdminClientLayout";
import AuthProvider from "@/components/admin/AuthProvider";

export default async function AdminLayout({
  children,
}) {
  const session = await getServerSession(authOptions);
  
  return (
    <AuthProvider session={session}>
      <AdminClientLayout>{children}</AdminClientLayout>
    </AuthProvider>
  );
}
