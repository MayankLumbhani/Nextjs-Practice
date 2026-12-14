
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-[80vh] items-center justify-center bg-slate-50 px-5 py-16">
      <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm sm:p-12">

        {/* 404 Illustration */}
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-indigo-50 text-3xl font-bold text-indigo-600">
          404
        </div>

        {/* Heading */}
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Employee Not Found
        </h1>

        {/* Description */}
        <p className="mx-auto mt-4 max-w-sm text-sm leading-6 text-slate-500 sm:text-base">
          Sorry, we couldn't find the employee profile you're looking for.
          They may have been removed or the URL might be incorrect.
        </p>

        {/* Back Button */}
        <Link
          href="/team"
          className="mt-8 inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-indigo-700 hover:shadow-md"
        >
          <span>←</span>
          Back to Team Directory
        </Link>

        <p className="mt-8 border-t border-slate-100 pt-5 text-xs text-slate-400">
          Team Directory · Employee Management
        </p>

      </div>
    </main>
  );
}
