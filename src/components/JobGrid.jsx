import { Link } from "react-router-dom";

const JobGrid = ({ jobs }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {jobs?.map((job) => (
        <article
          key={job.id}
          className="group p-5 border border-gray-800 rounded-xl shadow-md bg-gray-900 text-gray-300 flex flex-col justify-between transition-all duration-300 hover:border-gray-700 hover:shadow-xl hover:-translate-y-1"
        >
          <div>
            {/* Job Header */}
            <div className="mb-4">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-gray-500 block mb-1">
                Job Title
              </span>
              <h3 className="text-white text-lg font-bold tracking-tight transition-colors group-hover:text-sky-400">
                {job.title}
              </h3>
            </div>

            {/* Company & Location Metadata */}
            <div className="space-y-2 mb-6 text-sm">
              <div>
                <span className="text-xs text-gray-500 block">Company</span>
                <p className="text-sky-400 font-semibold">{job.company}</p>
              </div>
              <div>
                <span className="text-xs text-gray-500 block">Location</span>
                <p className="text-violet-400 font-medium">{job.location}</p>
              </div>
            </div>
          </div>

          {/* Action Link Button */}
          <Link
            to={`/jobs/${job.id}`}
            state={{ job }}
            className="w-full text-center inline-flex items-center justify-center px-4 py-2.5 rounded-lg text-sm font-medium bg-gray-800 text-gray-200 border border-gray-700 transition-colors duration-200 hover:bg-sky-500 hover:text-white hover:border-sky-500"
          >
            See Details
            <svg
              className="w-4 h-4 ml-1.5 transition-transform duration-200 group-hover:translate-x-0.5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </Link>
        </article>
      ))}
    </div>
  );
};

export default JobGrid;
