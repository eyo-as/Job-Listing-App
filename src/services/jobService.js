const BASE_URL = "https://jsonfakery.com/jobs";

const getAllJobs = async (signal) => {
  try {
    const response = await fetch(BASE_URL, { signal });

    if (!response.ok) {
      throw new Error(
        "Unable to load jobs right now. Please refresh or try again later.",
      );
    }

    return await response.json();
  } catch (error) {
    if (error.name === "AbortError") {
      throw error;
    }

    console.error("Failed to fetch jobs:", error);
    throw error;
  }
};

const getSingleJob = async (jobId, signal) => {
  const jobs = await getAllJobs(signal);
  const foundJob = jobs.find((job) => String(job.id) === String(jobId));

  if (!foundJob) {
    throw new Error(
      "Job not found. Double-check the selected item or try again.",
    );
  }

  return foundJob;
};

export { getAllJobs, getSingleJob };
