import NextAuth from "next-auth";
import Google from "next-auth/providers/google";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { connectToDatabase } from "@/lib/mongodb";
import UserModel from "@/models/User";

// Auth.js (NextAuth v5) configuration
export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Google,
    Credentials({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null;
        }

        const email = String(credentials.email).toLowerCase().trim();
        const password = String(credentials.password);

        await connectToDatabase();

        // Find the user by email in MongoDB
        const user = await UserModel.findOne({ email });
        if (!user || !user.password) {
          return null;
        }

        // Compare the entered password with the hashed password in MongoDB
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
          return null;
        }

        // Return the user object to store inside the JWT token
        return {
          id: user._id.toString(),
          name: user.name,
          email: user.email,
          role: user.role,
        };
      },
    }),
  ],
  session: {
    strategy: "jwt",
  },
  pages: {
    signIn: "/login",
  },
  callbacks: {
    // Save user id and role into the JWT token on login
    async jwt({ token, user, account }) {
      if (account?.provider === "google" && user?.email) {
        await connectToDatabase();
        const email = user.email.toLowerCase().trim();
        let dbUser = await UserModel.findOne({ email });

        if (!dbUser) {
          dbUser = await UserModel.create({
            name: user.name || "AURELLE Guest",
            email,
            role: "USER",
          });
        }

        token.id = dbUser._id.toString();
        token.role = dbUser.role || "USER";
      } else if (user) {
        token.id = user.id;
        token.role = user.role || "USER";
      }
      return token;
    },
    // Expose id and role on the session object for pages and components
    async session({ session, token }) {
      if (session.user) {
        session.user.id = String(token.id || "");
        session.user.role = (token.role as "USER" | "ADMIN") || "USER";
      }
      return session;
    },
  },
});
