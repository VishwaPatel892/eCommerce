import { Suspense } from "react";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";

// Helper Server Component that checks the user's session on the server
async function ProfileContent() {
  const session = await auth();

  // Protect this route: redirect unauthenticated visitors to /login
  if (!session?.user) {
    redirect("/login");
  }

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-xs sm:p-8">
      <h1 className="text-2xl font-bold text-gray-900">My Profile</h1>
      <p className="mt-1 text-sm text-gray-600">
        This is a protected page. Only logged-in users can view it.
      </p>

      <div className="mt-6 space-y-3 text-sm">
        <div className="flex justify-between border-b border-gray-100 pb-2">
          <span className="font-medium text-gray-600">Name</span>
          <span className="font-semibold text-gray-900">
            {session.user.name}
          </span>
        </div>

        <div className="flex justify-between border-b border-gray-100 pb-2">
          <span className="font-medium text-gray-600">Email</span>
          <span className="font-semibold text-gray-900">
            {session.user.email}
          </span>
        </div>

        <div className="flex justify-between pb-2">
          <span className="font-medium text-gray-600">Role</span>
          <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-semibold text-blue-700">
            {session.user.role}
          </span>
        </div>
      </div>
    </div>
  );
}

export default function ProfilePage() {
  return (
    <section className="mx-auto max-w-xl px-4 py-12 sm:px-6">
      <Suspense fallback={<p className="text-gray-500">Loading profile...</p>}>
        <ProfileContent />
      </Suspense>
    </section>
  );
}
