import Link from "next/link";
import { team } from "../../../data/team";

export default function TeamPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-5 py-14 sm:px-8">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <header className="mb-10">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-indigo-600">
            Our People
          </p>

          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Meet Our Team
          </h1>

          <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-500">
            Get to know the talented people behind our organization.
            Explore their roles, departments, and experiences.
          </p>

          <div className="mt-6 inline-flex items-center rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600 shadow-sm">
            <span className="mr-2 h-2 w-2 rounded-full bg-emerald-500"></span>
            {team.length} Team Members
          </div>
        </header>

        {/* Employee Grid */}
        <section>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

            {team.map((emp) => (
              <Link
                key={emp.slug}
                href={`/team/${emp.slug}`}
                className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-lg"
              >
                {/* Employee Initial */}
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-indigo-50 text-xl font-bold text-indigo-600 transition-colors group-hover:bg-indigo-600 group-hover:text-white">
                  {emp.name.charAt(0)}
                </div>

                {/* Employee Details */}
                <div>
                  <h2 className="text-xl font-semibold text-slate-900 group-hover:text-indigo-600">
                    {emp.name}
                  </h2>

                  <p className="mt-1 text-sm font-medium text-indigo-600">
                    {emp.role}
                  </p>

                  <div className="mt-4">
                    <span className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-600">
                      {emp.department}
                    </span>
                  </div>

                  <p className="mt-5 line-clamp-3 text-sm leading-6 text-slate-500">
                    {emp.bio}
                  </p>
                </div>

                {/* Profile Link */}
                <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                  <span className="text-sm font-semibold text-slate-700 group-hover:text-indigo-600">
                    View Profile
                  </span>

                  <span className="text-lg text-slate-400 transition-transform group-hover:translate-x-1 group-hover:text-indigo-600">
                    →
                  </span>
                </div>
              </Link>
            ))}

          </div>
        </section>

      </div>
    </main>
  );
}
