import { DefaultSession } from "next-auth";

// Extend Auth.js types so TypeScript knows session.user has id and role
declare module "next-auth" {
  interface User {
    role?: "USER" | "ADMIN";
  }

  interface Session {
    user: {
      id: string;
      role: "USER" | "ADMIN";
    } & DefaultSession["user"];
  }
}
