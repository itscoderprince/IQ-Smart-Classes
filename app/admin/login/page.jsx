"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Lock, Mail } from "lucide-react";
import { toast } from "sonner";
import Link from "next/link";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const result = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    setLoading(false);

    if (result?.error) {
      toast.error("Invalid credentials", {
        description: "Please check your email and password.",
      });
    } else {
      toast.success("Welcome back!", {
        description: "Successfully logged into the admin dashboard.",
      });
      router.push("/admin/dashboard");
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      <Link href="/" className="mb-8 font-bold text-primary text-3xl tracking-tight flex items-center gap-2">
        <div className="w-10 h-10 bg-primary text-white rounded-lg flex items-center justify-center text-2xl font-black">
          IQ
        </div>
        The Smart Class
      </Link>
      
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
        <div className="bg-primary/5 p-6 border-b border-gray-50">
          <h1 className="text-2xl font-bold text-text-primary text-center">Admin Access</h1>
          <p className="text-text-muted text-sm text-center mt-1">Sign in to manage the platform</p>
        </div>
        
        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          <div className="space-y-2">
            <Label htmlFor="email" className="text-gray-700">Email Address</Label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <input 
                id="email"
                type="email" 
                placeholder="admin@iqthesmartclass.in" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full pl-10 pr-3 py-6 bg-transparent border rounded-md outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="password" className="text-gray-700">Password</Label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <input 
                id="password"
                type="password" 
                placeholder="••••••••" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full pl-10 pr-3 py-6 bg-transparent border rounded-md outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>
          </div>

          <Button type="submit" disabled={loading} className="w-full bg-primary hover:bg-primary-dark text-white py-6 text-lg rounded-xl transition-all shadow-md">
            {loading ? "Verifying..." : "Sign In to Dashboard"}
          </Button>
        </form>
      </div>
      
      <p className="mt-8 text-sm text-gray-500">
        This area is restricted to authorized personnel only.
      </p>
    </div>
  );
}
