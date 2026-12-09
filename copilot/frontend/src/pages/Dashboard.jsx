import { Link } from "react-router-dom";
import ApplicationStatusBadge from "../components/ApplicationStatusBadge";
import {
  formatApplicationDate,
  useApplications,
} from "../services/ApplicationContext";

const activeStatuses = new Set([
  "Applied",
  "Screening",
  "Interview",
  "Technical Round",
  "HR Round",
  "Offer",
]);
const interviewStatuses = new Set(["Interview", "Technical Round", "HR Round"]);

function Dashboard() {
  const { applications, dashboardStats, loadingDashboard, error } =
    useApplications();

  const stats = {
    totalApplications: dashboardStats?.totalApplications ?? applications.length,
    activeApplications:
      dashboardStats?.activeApplications ??
      applications.filter((application) =>
        activeStatuses.has(application.status),
      ).length,
    interviews:
      dashboardStats?.interviews ??
      applications.filter((application) =>
        interviewStatuses.has(application.status),
      ).length,
    offers:
      dashboardStats?.offers ??
      applications.filter((application) => application.status === "Offer")
        .length,
    rejected:
      dashboardStats?.rejected ??
      applications.filter((application) => application.status === "Rejected")
        .length,
  };

  const summaryCards = [
    { label: "Total Applications", value: stats.totalApplications },
    {
      label: "Active Applications",
      value: stats.activeApplications,
    },
    {
      label: "Interviews",
      value: stats.interviews,
    },
    {
      label: "Offers",
      value: stats.offers,
    },
    {
      label: "Rejected",
      value: stats.rejected,
    },
  ];
  const recentApplications = [...applications]
    .sort((first, second) =>
      second.appliedDate.localeCompare(first.appliedDate),
    )
    .slice(0, 5);

  return (
    <>
      <div className="page-heading">
        <div>
          <p className="eyebrow">Overview</p>
          <h1>Good morning, let&apos;s get organized.</h1>
          <p className="subtitle">
            A clear view of your job search starts here.
          </p>
        </div>
        <Link className="primary-button" to="/applications/new">
          + Add application
        </Link>
      </div>
      {error && (
        <div className="form-status error-status" role="alert">
          {error}
        </div>
      )}
      {loadingDashboard && !applications.length ? (
        <section className="panel empty-state">
          <div>
            <div className="empty-icon" aria-hidden="true">
              ▦
            </div>
            <h2>Loading dashboard…</h2>
            <p>Refreshing the latest job-search statistics.</p>
          </div>
        </section>
      ) : (
        <section
          className="summary-grid dashboard-summary"
          aria-label="Application summary"
        >
          {summaryCards.map((card) => (
            <article className="summary-card" key={card.label}>
              <span className="summary-label">{card.label}</span>
              <strong className="summary-value">{card.value}</strong>
            </article>
          ))}
        </section>
      )}
      <section className="panel recent-panel">
        <div className="panel-heading">
          <div>
            <h2 className="panel-title">Recent Applications</h2>
            <p className="panel-caption">Your latest job search activity</p>
          </div>
          <Link className="panel-link" to="/applications">
            View All Applications
          </Link>
        </div>
        {recentApplications.length ? (
          <div className="recent-table-wrapper">
            <table className="recent-table">
              <thead>
                <tr>
                  <th>Company</th>
                  <th>Job Title</th>
                  <th>Applied Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {recentApplications.map((application) => (
                  <tr key={application.id}>
                    <td>
                      <strong>{application.company}</strong>
                    </td>
                    <td>{application.jobTitle}</td>
                    <td>{formatApplicationDate(application.appliedDate)}</td>
                    <td>
                      <ApplicationStatusBadge status={application.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="empty-state dashboard-empty">
            <div>
              <div className="empty-icon" aria-hidden="true">
                +
              </div>
              <h2>No applications yet</h2>
              <p>Add your first application to begin tracking your progress.</p>
              <Link
                className="primary-button inline-button"
                to="/applications/new"
              >
                Add Application
              </Link>
            </div>
          </div>
        )}
      </section>
    </>
  );
}

export default Dashboard;
