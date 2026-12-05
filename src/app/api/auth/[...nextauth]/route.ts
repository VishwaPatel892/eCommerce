import { handlers } from "@/lib/auth";

// Auth.js handles all /api/auth/* routes (signin, signout, session, etc.)
export const { GET, POST } = handlers;
