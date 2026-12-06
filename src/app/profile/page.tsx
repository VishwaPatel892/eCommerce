import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";

async function ProfileContent() {
  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  return (
    <div className="rounded-3xl border border-[#E8DDD0] bg-[#FDFBF7] p-6 shadow-xs sm:p-8">
      <div className="flex items-center gap-4 border-b border-[#E8DDD0] pb-6">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#EFE5D8] font-serif-luxury text-2xl font-bold text-[#6E4E37]">
          {(session.user.name || "A")[0].toUpperCase()}
        </div>
        <div>
          <h1 className="font-serif-luxury text-2xl font-semibold text-[#2C221E]">
            {session.user.name}
          </h1>
          <p className="text-xs text-[#7A6A5E]">{session.user.email}</p>
        </div>
      </div>

      <div className="mt-6 space-y-3 text-sm">
        <div className="flex justify-between border-b border-[#E8DDD0] pb-2">
          <span className="text-[#6B5B50]">Account Role</span>
          <span className="rounded-full bg-[#EFE5D8] px-3 py-0.5 text-xs font-semibold text-[#6E4E37]">
            {session.user.role}
          </span>
        </div>

        <div className="flex items-center justify-between pt-2">
          <Link
            href="/orders"
            className="text-sm font-semibold text-[#6E4E37] hover:underline"
          >
            View My Orders &rarr;
          </Link>
          {session.user.role === "ADMIN" && (
            <Link
              href="/admin"
              className="text-sm font-semibold text-[#6E4E37] hover:underline"
            >
              Admin Dashboard &rarr;
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ProfilePage() {
  return (
    <section className="mx-auto max-w-xl px-4 py-12 sm:px-6">
      <Suspense
        fallback={<p className="text-sm text-[#7A6A5E]">Loading profile...</p>}
      >
        <ProfileContent />
      </Suspense>
    </section>
  );
}
