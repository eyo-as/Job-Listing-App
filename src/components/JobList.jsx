import { useEffect, useState } from "react";
import { TailwindSpinner } from "./TawilwindSpinner";
import { getAllJobs } from "../services/jobService";
import JobGrid from "./JobGrid";

const JobList = () => {
  const [jobs, setJobs] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    const loadJobs = async () => {
      try {
        setLoading(true);
        setError(null);
        const fetchedJobs = await getAllJobs(controller.signal);
        setJobs(fetchedJobs);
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
  }, []);

  const normalizedQuery = query.trim().toLowerCase();
  const filteredResults = normalizedQuery
    ? jobs.filter((job) => {
        const searchText =
          `${job.title || ""} ${job.company || ""} ${job.location || ""} ${job.description || ""} ${job.job_category || ""} ${job.qualification || ""}`.toLowerCase();
        return searchText.includes(normalizedQuery);
      })
    : jobs;

  return (
    <div className="min-h-screen bg-gray-950 py-12 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-7xl">
        {/* Page Title Dashboard Section */}
        <div className="text-center mb-10 max-w-xl mx-auto">
          <h1 className="text-4xl text-white font-extrabold tracking-tight mb-2 sm:text-5xl">
            Jobs Portal
          </h1>
          <p className="text-gray-500 text-sm">
            Explore open career tracks and opportunities available today.
          </p>
        </div>

        <div className="max-w-2xl mx-auto mb-8">
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Search by title, company, location, category, or qualifications
          </label>
          <input
            type="text"
            placeholder="Search jobs..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full rounded-2xl border border-gray-800 bg-gray-900 px-4 py-3 text-sm text-gray-100 placeholder:text-gray-500 outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20"
          />
        </div>

        {error ? (
          /* Styled Error Layout */
          <div className="max-w-md mx-auto p-4 border border-red-900/50 rounded-xl bg-red-950/20 text-red-400 flex items-center gap-3 shadow-lg">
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
            <div className="text-left">
              <h5 className="font-semibold text-sm">Failed to Load Postings</h5>
              <p className="text-xs text-red-400/80 mt-0.5">{error}</p>
            </div>
          </div>
        ) : loading ? (
          /* Centered Spinner Loading State */
          <div className="flex flex-col items-center justify-center py-24">
            <TailwindSpinner />
            <p className="text-sm text-gray-500 mt-4 animate-pulse tracking-wide">
              Syncing latest listings...
            </p>
          </div>
        ) : filteredResults.length > 0 ? (
          /* Target Content Grid */
          <JobGrid jobs={filteredResults} />
        ) : (
          /* Fallback/Empty State Template */
          <div className="max-w-md mx-auto text-center p-12 bg-gray-900 rounded-xl border border-dashed border-gray-800 shadow-inner">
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
                d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0a2 2 0 01-2 2H6a2 2 0 01-2-2m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
              />
            </svg>
            <p className="text-gray-400 text-lg font-medium">
              {query
                ? "No jobs match that search query."
                : "No jobs available right now."}
            </p>
            <p className="text-gray-500 text-sm mt-1">
              {query
                ? "Try a different keyword or clear the search box."
                : "Please check back again later or update your filters."}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default JobList;
