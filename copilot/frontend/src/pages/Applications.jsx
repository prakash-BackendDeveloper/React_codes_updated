import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import ApplicationStatusBadge from "../components/ApplicationStatusBadge";
import {
  formatApplicationDate,
  JOB_TYPES,
  STATUSES,
  useApplications,
  WORK_MODES,
} from "../services/ApplicationContext";

const sortOptions = [
  ["newest", "Newest First"],
  ["oldest", "Oldest First"],
  ["company-asc", "Company A-Z"],
  ["company-desc", "Company Z-A"],
];

const initialFilters = { status: "", jobType: "", workMode: "" };

function Applications() {
  const {
    applications,
    loading,
    error,
    isDeleting,
    deleteApplication,
    fetchApplications,
  } = useApplications();
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState(initialFilters);
  const [sortBy, setSortBy] = useState("newest");
  const [applicationToDelete, setApplicationToDelete] = useState(null);

  useEffect(() => {
    const nextSort =
      sortBy === "company-asc"
        ? "company_asc"
        : sortBy === "company-desc"
          ? "company_desc"
          : sortBy;

    fetchApplications({
      search,
      status: filters.status,
      jobType: filters.jobType,
      workMode: filters.workMode,
      sort: nextSort,
    });
  }, [
    fetchApplications,
    filters.jobType,
    filters.status,
    filters.workMode,
    search,
    sortBy,
  ]);

  const filteredApplications = useMemo(() => {
    const searchTerm = search.trim().toLowerCase();
    const matchingApplications = applications.filter((application) => {
      const matchesSearch = [
        application.company,
        application.jobTitle,
        application.location,
      ].some((value) => (value || "").toLowerCase().includes(searchTerm));
      const matchesStatus =
        !filters.status || application.status === filters.status;
      const matchesJobType =
        !filters.jobType || application.jobType === filters.jobType;
      const matchesWorkMode =
        !filters.workMode || application.workMode === filters.workMode;
      return (
        matchesSearch && matchesStatus && matchesJobType && matchesWorkMode
      );
    });

    return matchingApplications.sort((first, second) => {
      if (sortBy === "oldest")
        return first.appliedDate.localeCompare(second.appliedDate);
      if (sortBy === "company-asc")
        return first.company.localeCompare(second.company);
      if (sortBy === "company-desc")
        return second.company.localeCompare(first.company);
      return second.appliedDate.localeCompare(first.appliedDate);
    });
  }, [applications, filters, search, sortBy]);

  const hasActiveFilters = search || Object.values(filters).some(Boolean);

  function updateFilter(event) {
    const { name, value } = event.target;
    setFilters((current) => ({ ...current, [name]: value }));
  }

  function clearFilters() {
    setSearch("");
    setFilters(initialFilters);
    setSortBy("newest");
  }

  async function confirmDelete() {
    const success = await deleteApplication(applicationToDelete.id);
    if (success) {
      setApplicationToDelete(null);
    }
  }

  return (
    <>
      <div className="page-heading">
        <div>
          <p className="eyebrow">Your pipeline</p>
          <h1>Applications</h1>
          <p className="subtitle">Keep every opportunity in one place.</p>
        </div>
        <Link className="primary-button" to="/applications/new">
          + Add application
        </Link>
      </div>
      <section className="panel applications-panel">
        <div className="application-toolbar">
          <label className="search-field">
            <span className="visually-hidden">Search applications</span>
            <span aria-hidden="true">⌕</span>
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search company, title, or location"
            />
          </label>
          <div className="filter-grid">
            <label className="filter-field">
              <span>Status</span>
              <select
                name="status"
                value={filters.status}
                onChange={updateFilter}
              >
                <option value="">All statuses</option>
                {STATUSES.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </label>
            <label className="filter-field">
              <span>Job type</span>
              <select
                name="jobType"
                value={filters.jobType}
                onChange={updateFilter}
              >
                <option value="">All job types</option>
                {JOB_TYPES.map((jobType) => (
                  <option key={jobType} value={jobType}>
                    {jobType}
                  </option>
                ))}
              </select>
            </label>
            <label className="filter-field">
              <span>Work mode</span>
              <select
                name="workMode"
                value={filters.workMode}
                onChange={updateFilter}
              >
                <option value="">All work modes</option>
                {WORK_MODES.map((workMode) => (
                  <option key={workMode} value={workMode}>
                    {workMode}
                  </option>
                ))}
              </select>
            </label>
            <label className="filter-field">
              <span>Sort by</span>
              <select
                value={sortBy}
                onChange={(event) => setSortBy(event.target.value)}
              >
                {sortOptions.map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>
        {error && (
          <div className="form-status error-status" role="alert">
            {error}
          </div>
        )}
        <div className="results-row">
          <span>
            Showing {filteredApplications.length} of {applications.length}{" "}
            applications
          </span>
          {hasActiveFilters && (
            <button
              className="text-button"
              type="button"
              onClick={clearFilters}
            >
              Clear filters
            </button>
          )}
        </div>
        {loading && !applications.length ? (
          <div className="empty-state filtered-empty">
            <div>
              <div className="empty-icon" aria-hidden="true">
                ⌕
              </div>
              <h2>Loading applications…</h2>
              <p>Fetching your opportunities from the server.</p>
            </div>
          </div>
        ) : filteredApplications.length ? (
          <div className="table-wrapper">
            <table className="applications-table">
              <thead>
                <tr>
                  <th>Company</th>
                  <th>Job Title</th>
                  <th>Location</th>
                  <th>Job Type</th>
                  <th>Work Mode</th>
                  <th>Applied Date</th>
                  <th>Status</th>
                  <th>Source</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredApplications.map((application) => (
                  <tr key={application.id}>
                    <td>
                      <strong>{application.company}</strong>
                    </td>
                    <td>{application.jobTitle}</td>
                    <td>{application.location || "-"}</td>
                    <td>{application.jobType || "-"}</td>
                    <td>{application.workMode || "-"}</td>
                    <td>{formatApplicationDate(application.appliedDate)}</td>
                    <td>
                      <ApplicationStatusBadge status={application.status} />
                    </td>
                    <td>{application.source || "-"}</td>
                    <td>
                      <div className="table-actions">
                        <Link
                          className="action-link"
                          to={`/applications/${application.id}`}
                        >
                          View
                        </Link>
                        <Link
                          className="action-link"
                          to={`/applications/${application.id}/edit`}
                        >
                          Edit
                        </Link>
                        <button
                          className="action-link action-danger"
                          type="button"
                          onClick={() => setApplicationToDelete(application)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="empty-state filtered-empty">
            <div>
              <div className="empty-icon" aria-hidden="true">
                ⌕
              </div>
              <h2>
                {applications.length
                  ? "No applications found"
                  : "No applications yet"}
              </h2>
              <p>
                {applications.length
                  ? "Try adjusting your search or clearing the filters."
                  : "Add your first application to begin tracking your progress."}
              </p>
              {applications.length && hasActiveFilters ? (
                <button
                  className="secondary-button inline-button"
                  type="button"
                  onClick={clearFilters}
                >
                  Clear filters
                </button>
              ) : !applications.length ? (
                <Link
                  className="primary-button inline-button"
                  to="/applications/new"
                >
                  Add Application
                </Link>
              ) : null}
            </div>
          </div>
        )}
      </section>
      {applicationToDelete && (
        <div className="modal-backdrop" role="presentation">
          <div
            className="confirm-dialog"
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="delete-title"
          >
            <h2 id="delete-title">Delete application?</h2>
            <p>Are you sure you want to delete this application?</p>
            <div className="dialog-actions">
              <button
                className="secondary-button"
                type="button"
                onClick={() => setApplicationToDelete(null)}
              >
                Cancel
              </button>
              <button
                className="danger-button"
                type="button"
                onClick={confirmDelete}
                disabled={isDeleting}
              >
                {isDeleting ? "Deleting..." : "Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Applications;
