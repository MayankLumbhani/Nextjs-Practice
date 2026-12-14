import { team } from "../../../../data/team";
import { notFound } from "next/navigation";
import Link from "next/link";

export function generateStaticParams() {
  return team.map((emp) => ({
    slug: emp.slug,
  }));
}

const employeePage = async ({
  params,
}: {
  params: Promise<{ slug: string }>;
}) => {
  const { slug } = await params;

  const employee = team.find((emp) => emp.slug === slug);

  if (!employee) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-slate-50 px-5 py-14 sm:px-8">
      <div className="mx-auto max-w-4xl">
        {/* Back Navigation */}
        <Link
          href="/team"
          className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition-colors hover:text-indigo-600"
        >
          <span>←</span>
          Back to Team Directory
        </Link>

        {/* Profile Card */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          {/* Header Banner */}
          <div className="h-36 bg-gradient-to-r from-indigo-600 to-violet-500 sm:h-44" />

          <div className="px-6 pb-8 sm:px-10 sm:pb-10">
            {/* Employee Avatar */}
            <div className="-mt-12 mb-6 flex h-24 w-24 items-center justify-center rounded-2xl border-4 border-white bg-indigo-50 text-4xl font-bold text-indigo-600 shadow-sm sm:-mt-14 sm:h-28 sm:w-28 sm:text-5xl">
              {employee.name.charAt(0)}
            </div>

            {/* Basic Information */}
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-indigo-600">
                Employee Profile
              </p>

              <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                {employee.name}
              </h1>

              <p className="mt-2 text-lg font-medium text-slate-500">
                {employee.role}
              </p>
            </div>

            {/* Divider */}
            <div className="my-8 border-t border-slate-100" />

            {/* Employee Details */}
            <div>
              <h2 className="mb-5 text-lg font-bold text-slate-900">
                Employee Information
              </h2>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="rounded-xl bg-slate-50 p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Department
                  </p>
                  <p className="mt-2 text-base font-semibold text-slate-800">
                    {employee.department}
                  </p>
                </div>

                <div className="rounded-xl bg-slate-50 p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Designation
                  </p>
                  <p className="mt-2 text-base font-semibold text-slate-800">
                    {employee.role}
                  </p>
                </div>
              </div>
            </div>

            {/* About Employee */}
            <div className="mt-8">
              <h2 className="mb-3 text-lg font-bold text-slate-900">About</h2>

              <p className="text-sm leading-7 text-slate-600 sm:text-base">
                {employee.bio}
              </p>
            </div>

            {/* Footer */}
            <div className="mt-10 border-t border-slate-100 pt-6">
              <p className="text-xs text-slate-400">
                Team Directory · Employee Management
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default employeePage;
