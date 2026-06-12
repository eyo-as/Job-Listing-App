import { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { getSingleJob } from "../services/jobService";
import { TailwindSpinner } from "./TawilwindSpinner";

const JobCard = () => {
  const { jobId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const passedJob = location.state?.job;

  const [job, setJob] = useState(passedJob ?? null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(!passedJob);

  useEffect(() => {
    if (passedJob) {
      return;
    }

    const controller = new AbortController();
    const loadJobs = async () => {
      try {
        setLoading(true);
        setError(null);
        const fetchedJob = await getSingleJob(jobId, controller.signal);
        setJob(fetchedJob);
      } catch (error) {
        if (error.name === "AbortError") {
          return;
        }

        console.error("Job fetch failed:", error);
        setError(
          error.message || "An unexpected error occurred while loading jobs.",
        );
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    loadJobs();

    return () => {
      controller.abort();
    };
  }, [jobId, passedJob]);

  const qualificationItems = (() => {
    const rawQualifications = job?.qualification ?? job?.qualifications;

    if (!rawQualifications) {
      return [];
    }

    if (Array.isArray(rawQualifications)) {
      return rawQualifications;
    }

    if (typeof rawQualifications === "string") {
      const trimmed = rawQualifications.trim();

      if (trimmed.startsWith("[") && trimmed.endsWith("]")) {
        try {
          const parsed = JSON.parse(trimmed);
          if (Array.isArray(parsed)) {
            return parsed;
          }
        } catch {
          // fallback to string splitting below
        }
      }

      return trimmed
        .split(/\r?\n|,|\||;|•/)
        .map((item) => item.replace(/^[\s\-–•]+/, "").trim())
        .filter(Boolean);
    }

    return [String(rawQualifications)];
  })();

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        {/* Page Title Header */}
        <div className="flex items-center justify-between mb-8 border-b border-gray-800 pb-4">
          <h1 className="text-xl font-bold tracking-wider uppercase text-gray-400 sm:text-2xl">
            Job Detail
          </h1>
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-800 text-gray-400 border border-gray-700">
            Overview
          </span>
        </div>

        {error ? (
          /* Error State Card */
          <div className="p-4 border border-red-900/50 rounded-xl bg-red-950/20 text-red-400 flex items-center gap-3 shadow-lg">
            <svg
              className="w-5 h-5 flex-shrink-0"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
              />
            </svg>
            <div>
              <h5 className="font-semibold text-sm">System Error</h5>
              <p className="text-xs text-red-400/80 mt-0.5">{error}</p>
            </div>
          </div>
        ) : loading ? (
          /* Loading State Container */
          <div className="flex flex-col items-center justify-center py-20">
            <TailwindSpinner />
            <p className="text-sm text-gray-500 mt-4 animate-pulse">
              Retrieving vacancy details...
            </p>
          </div>
        ) : job ? (
          /* Main Job Card */
          <article className="p-6 border border-gray-800 rounded-xl shadow-2xl bg-gray-900 text-gray-300">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="mb-4 inline-flex items-center gap-2 rounded-full border border-gray-800 bg-gray-950 px-3 py-2 text-xs font-medium text-gray-200 transition hover:bg-gray-900"
            >
              ← Back
            </button>
            {/* Header Section */}
            <div className="border-b border-gray-800 pb-4 mb-4">
              <h3 className="text-white text-2xl font-bold tracking-tight mb-1">
                {job.title}
              </h3>
              <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
                <p className="text-sky-400 font-semibold">
                  <span className="text-gray-500 font-normal">Company:</span>{" "}
                  {job.company}
                </p>
                <span className="text-gray-700 hidden sm:inline">|</span>
                <p className="text-violet-400 font-medium">
                  <span className="text-gray-500 font-normal">Location:</span>{" "}
                  {job.location}
                </p>
                <span className="text-gray-700 hidden sm:inline">|</span>
                <p className="text-emerald-400 font-medium">
                  <span className="text-gray-500 font-normal">Type:</span>{" "}
                  {job.employment_type}
                </p>
              </div>
            </div>

            {/* Job Description */}
            <div className="mb-6">
              <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                Job Description
              </h4>
              <p className="text-gray-400 leading-relaxed text-sm bg-gray-950 p-4 rounded-lg border border-gray-800 whitespace-pre-line">
                {job.description}
              </p>
            </div>

            {/* Details Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm bg-gray-950/50 p-4 rounded-xl border border-gray-800 mb-4">
              <div>
                <span className="text-gray-500 block text-xs font-medium uppercase tracking-wider">
                  Category
                </span>
                <span className="text-white font-medium">
                  {job.job_category}
                </span>
              </div>

              <div>
                <span className="text-gray-500 block text-xs font-medium uppercase tracking-wider">
                  Work Mode
                </span>
                <span className="text-white font-medium">
                  {job.is_remote_work ? "Remote" : "On-site / Hybrid"}
                </span>
              </div>

              <div>
                <span className="text-gray-500 block text-xs font-medium uppercase tracking-wider">
                  Salary Range
                </span>
                <span className="text-amber-400 font-semibold">
                  ${job.salary_from} - ${job.salary_to}
                </span>
              </div>

              <div>
                <span className="text-gray-500 block text-xs font-medium uppercase tracking-wider">
                  Openings Available
                </span>
                <span className="text-white font-medium">
                  {job.number_of_opening}
                </span>
              </div>

              <div className="sm:col-span-2">
                <span className="text-gray-500 block text-xs font-medium uppercase tracking-wider">
                  Required Qualifications
                </span>
                {qualificationItems.length > 0 ? (
                  <ul className="mt-2 list-disc list-inside space-y-2 text-gray-100">
                    {qualificationItems.map((item, index) => (
                      <li key={index} className="text-sm">
                        {item}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <span className="text-white font-medium">N/A</span>
                )}
              </div>

              <div className="sm:col-span-2 border-t border-gray-800/60 pt-2 mt-1">
                <span className="text-gray-500 block text-xs font-medium uppercase tracking-wider">
                  Contact Information
                </span>
                <span className="text-sky-400 font-medium">{job.contact}</span>
              </div>
            </div>

            {/* Footer Dates */}
            <div className="flex flex-wrap justify-between items-center text-xs text-gray-500 pt-3 border-t border-gray-800">
              <div className="space-y-0.5">
                <p>
                  <span className="font-medium text-gray-400">Posted:</span>{" "}
                  {job.created_at}
                </p>
                <p>
                  <span className="font-medium text-gray-400">Updated:</span>{" "}
                  {job.updated_at}
                </p>
              </div>
              <div className="bg-red-950/40 text-red-400 px-3 py-1.5 rounded-lg border border-red-900/40 mt-2 sm:mt-0 font-medium">
                <span className="font-semibold uppercase tracking-wide text-[10px] block text-red-500 opacity-80">
                  Application Deadline
                </span>
                {job.application_deadline}
              </div>
            </div>
          </article>
        ) : (
          /* Fallback/Empty State Card */
          <div className="text-center p-12 bg-gray-900 rounded-xl border border-dashed border-gray-800 shadow-inner">
            <svg
              className="w-12 h-12 text-gray-600 mx-auto mb-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <p className="text-gray-400 text-lg font-medium">
              Job posting not found.
            </p>
            <p className="text-gray-500 text-sm mt-1 max-w-xs mx-auto">
              The listing may have expired or been removed. Please verify your
              parameters or check back again later.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default JobCard;
