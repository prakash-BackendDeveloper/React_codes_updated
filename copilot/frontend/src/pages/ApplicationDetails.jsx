import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import ApplicationStatusBadge from "../components/ApplicationStatusBadge";
import {
  formatApplicationDate,
  STATUSES,
  useApplications,
} from "../services/ApplicationContext";

function ApplicationDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const {
    applications,
    loading,
    error,
    isDeleting,
    deleteApplication,
    updateApplicationStatus,
    isSubmitting,
  } = useApplications();
  const [isConfirmingDelete, setIsConfirmingDelete] = useState(false);
  const application = applications.find((item) => item.id === id);

  if (loading && !application) {
    return (
      <section className="panel empty-state">
        <div>
          <div className="empty-icon" aria-hidden="true">
            ⌕
          </div>
          <h2>Loading application…</h2>
          <p>Fetching the latest details from the server.</p>
        </div>
      </section>
    );
  }

  if (!application)
    return (
      <section className="panel empty-state">
        <div>
          <h2>Application not found</h2>
          <p>This application may have been removed.</p>
          <Link className="primary-button inline-button" to="/applications">
            Back to applications
          </Link>
        </div>
      </section>
    );

  async function handleDelete() {
    const success = await deleteApplication(application.id);
    if (success) {
      navigate("/applications");
    }
  }

  async function handleStatusChange(nextStatus) {
    await updateApplicationStatus(application.id, nextStatus);
  }

  return (
    <>
      <div className="page-heading">
        <div>
          <Link className="back-link" to="/applications">
            &larr; Back to applications
          </Link>
          <p className="eyebrow">Application details</p>
          <h1>{application.jobTitle}</h1>
          <p className="subtitle">{application.company}</p>
        </div>
        <div className="page-actions">
          <Link
            className="secondary-button"
            to={`/applications/${application.id}/edit`}
          >
            Edit
          </Link>
          <button
            className="danger-button"
            type="button"
            onClick={() => setIsConfirmingDelete(true)}
          >
            Delete
          </button>
        </div>
      </div>
      {error && (
        <div className="form-status error-status" role="alert">
          {error}
        </div>
      )}
      <section className="panel details-panel">
        <div className="details-topline">
          <ApplicationStatusBadge status={application.status} />
          <span className="detail-date">
            Applied {formatApplicationDate(application.appliedDate)}
          </span>
        </div>
        <DetailSection title="Application Information">
          <DetailItem label="Company" value={application.company} />
          <DetailItem label="Job Title" value={application.jobTitle} />
          <DetailItem label="Location" value={application.location} />
          <DetailItem label="Job Type" value={application.jobType} />
          <DetailItem label="Work Mode" value={application.workMode} />
          <DetailItem
            label="Status"
            value={
              <select
                className="status-select"
                value={application.status}
                onChange={(event) => handleStatusChange(event.target.value)}
                disabled={isSubmitting}
              >
                {STATUSES.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            }
          />
          <DetailItem
            label="Applied Date"
            value={formatApplicationDate(application.appliedDate)}
          />
          <DetailItem label="Source" value={application.source} />
        </DetailSection>
        <DetailSection title="Job Information">
          <DetailItem
            label="Job URL"
            value={
              application.jobUrl ? (
                <a
                  className="external-link"
                  href={application.jobUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  {application.jobUrl}
                </a>
              ) : null
            }
          />
          <DetailItem label="Salary" value={application.salary} />
        </DetailSection>
        <DetailSection title="Recruiter Information">
          <DetailItem
            label="Recruiter Name"
            value={application.recruiterName}
          />
          <DetailItem
            label="Recruiter Email"
            value={application.recruiterEmail}
          />
        </DetailSection>
        <section className="detail-section notes-block">
          <h2>Notes</h2>
          <p>{application.notes || "No notes added"}</p>
        </section>
      </section>
      {isConfirmingDelete && (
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
                onClick={() => setIsConfirmingDelete(false)}
              >
                Cancel
              </button>
              <button
                className="danger-button"
                type="button"
                onClick={handleDelete}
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

function DetailSection({ title, children }) {
  return (
    <section className="detail-section">
      <h2>{title}</h2>
      <dl className="details-grid">{children}</dl>
    </section>
  );
}

function DetailItem({ label, value }) {
  return (
    <div className="detail-item">
      <dt>{label}</dt>
      <dd>{value || "Not provided"}</dd>
    </div>
  );
}

export default ApplicationDetails;
