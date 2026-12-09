import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import {
  createApplication as createApplicationApi,
  deleteApplication as deleteApplicationApi,
  getApplications as getApplicationsApi,
  getDashboardStats as getDashboardStatsApi,
  updateApplication as updateApplicationApi,
  updateApplicationStatus as updateApplicationStatusApi,
} from "./applicationApi";

export const JOB_TYPES = [
  "Full Time",
  "Part Time",
  "Contract",
  "Internship",
  "Freelance",
];

export const WORK_MODES = ["On-site", "Hybrid", "Remote"];

export const STATUSES = [
  "Applied",
  "Screening",
  "Interview",
  "Technical Round",
  "HR Round",
  "Offer",
  "Rejected",
  "Withdrawn",
];

export const SOURCES = [
  "LinkedIn",
  "Naukri",
  "Indeed",
  "Company Website",
  "Referral",
  "Other",
];

const ApplicationsContext = createContext(null);

function getUserFriendlyError(error) {
  if (!error) return "Something went wrong while loading your applications.";

  if (error.message?.includes("Failed to fetch")) {
    return "The server is unavailable right now. Please try again in a moment.";
  }

  return (
    error.message || "Something went wrong while loading your applications."
  );
}

export function ApplicationProvider({ children }) {
  const [applications, setApplications] = useState([]);
  const [dashboardStats, setDashboardStats] = useState({
    totalApplications: 0,
    activeApplications: 0,
    interviews: 0,
    offers: 0,
    rejected: 0,
  });
  const [loading, setLoading] = useState(false);
  const [loadingDashboard, setLoadingDashboard] = useState(false);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const fetchApplications = useCallback(async (params = {}) => {
    setLoading(true);
    setError("");

    try {
      const result = await getApplicationsApi(params);
      setApplications(result);
      return result;
    } catch (fetchError) {
      setApplications([]);
      setError(getUserFriendlyError(fetchError));
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchDashboardStats = useCallback(async () => {
    setLoadingDashboard(true);
    setError("");

    try {
      const result = await getDashboardStatsApi();
      setDashboardStats(result);
      return result;
    } catch (dashboardError) {
      setError(getUserFriendlyError(dashboardError));
      return {
        totalApplications: 0,
        activeApplications: 0,
        interviews: 0,
        offers: 0,
        rejected: 0,
      };
    } finally {
      setLoadingDashboard(false);
    }
  }, []);

  const createApplication = useCallback(
    async (application) => {
      setIsSubmitting(true);
      setError("");

      try {
        const created = await createApplicationApi(application);
        setApplications((current) => [created, ...current]);
        await fetchDashboardStats();
        return created;
      } catch (createError) {
        setError(getUserFriendlyError(createError));
        return null;
      } finally {
        setIsSubmitting(false);
      }
    },
    [fetchDashboardStats],
  );

  const updateApplication = useCallback(
    async (id, application) => {
      setIsSubmitting(true);
      setError("");

      try {
        const updated = await updateApplicationApi(id, application);
        setApplications((current) =>
          current.map((item) => (item.id === id ? updated : item)),
        );
        await fetchDashboardStats();
        return updated;
      } catch (updateError) {
        setError(getUserFriendlyError(updateError));
        return null;
      } finally {
        setIsSubmitting(false);
      }
    },
    [fetchDashboardStats],
  );

  const deleteApplication = useCallback(
    async (id) => {
      setIsDeleting(true);
      setError("");

      try {
        await deleteApplicationApi(id);
        setApplications((current) => current.filter((item) => item.id !== id));
        await fetchDashboardStats();
        return true;
      } catch (deleteError) {
        setError(getUserFriendlyError(deleteError));
        return false;
      } finally {
        setIsDeleting(false);
      }
    },
    [fetchDashboardStats],
  );

  const updateApplicationStatus = useCallback(
    async (id, status) => {
      setIsSubmitting(true);
      setError("");

      try {
        const updated = await updateApplicationStatusApi(id, status);
        setApplications((current) =>
          current.map((item) => (item.id === id ? updated : item)),
        );
        await fetchDashboardStats();
        return updated;
      } catch (statusError) {
        setError(getUserFriendlyError(statusError));
        return null;
      } finally {
        setIsSubmitting(false);
      }
    },
    [fetchDashboardStats],
  );

  useEffect(() => {
    fetchApplications();
    fetchDashboardStats();
  }, [fetchApplications, fetchDashboardStats]);

  return (
    <ApplicationsContext.Provider
      value={{
        applications,
        dashboardStats,
        loading,
        loadingDashboard,
        error,
        isSubmitting,
        isDeleting,
        fetchApplications,
        fetchDashboardStats,
        createApplication,
        updateApplication,
        updateApplicationStatus,
        deleteApplication,
      }}
    >
      {children}
    </ApplicationsContext.Provider>
  );
}

export function useApplications() {
  const context = useContext(ApplicationsContext);

  if (!context) {
    throw new Error(
      "useApplications must be used within an ApplicationProvider",
    );
  }

  return context;
}

export function formatApplicationDate(date) {
  if (!date) return "-";

  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(`${date}T00:00:00`));
}
