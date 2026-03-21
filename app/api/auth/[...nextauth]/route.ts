import NextAuth from "next-auth";
import { authOptions } from "../../../../lib/auth"; // Need to check if @/lib works. Just in case use relative or aliased if configured. It's safe to use @/lib/auth if tsconfig supports it, but relative is foolproof. Let's use @/lib/auth

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };
