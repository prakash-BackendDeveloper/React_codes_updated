import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  JOB_TYPES,
  SOURCES,
  STATUSES,
  useApplications,
  WORK_MODES,
} from "../services/ApplicationContext";

const emptyApplication = {
  company: "",
  jobTitle: "",
  location: "",
  jobType: "Full Time",
  workMode: "Hybrid",
  appliedDate: "",
  status: "Applied",
  source: "LinkedIn",
  jobUrl: "",
  salary: "",
  recruiterName: "",
  recruiterEmail: "",
  notes: "",
};

const fieldGroups = [
  [
    {
      name: "company",
      label: "Company",
      required: true,
      type: "text",
      placeholder: "e.g. Northstar Labs",
    },
    {
      name: "jobTitle",
      label: "Job Title",
      required: true,
      type: "text",
      placeholder: "e.g. Frontend Developer",
    },
    {
      name: "location",
      label: "Location",
      type: "text",
      placeholder: "e.g. Bengaluru, Karnataka",
    },
    {
      name: "appliedDate",
      label: "Applied Date",
      required: true,
      type: "date",
    },
  ],
  [
    { name: "jobType", label: "Job Type", type: "select", options: JOB_TYPES },
    {
      name: "workMode",
      label: "Work Mode",
      type: "select",
      options: WORK_MODES,
    },
    { name: "status", label: "Status", type: "select", options: STATUSES },
    { name: "source", label: "Job Source", type: "select", options: SOURCES },
  ],
  [
    {
      name: "jobUrl",
      label: "Job URL",
      type: "url",
      placeholder: "https://example.com/job",
    },
    {
      name: "salary",
      label: "Salary",
      type: "text",
      placeholder: "e.g. 18-22 LPA",
    },
    {
      name: "recruiterName",
      label: "Recruiter Name",
      type: "text",
      placeholder: "Optional",
    },
    {
      name: "recruiterEmail",
      label: "Recruiter Email",
      type: "email",
      placeholder: "name@company.com",
    },
  ],
];

function AddApplication() {
  const { id } = useParams();
  const navigate = useNavigate();
  const {
    applications,
    error,
    isSubmitting,
    createApplication,
    updateApplication,
  } = useApplications();
  const existingApplication = applications.find(
    (application) => application.id === id,
  );
  const isEditing = Boolean(id);
  const [formData, setFormData] = useState(
    () => existingApplication || emptyApplication,
  );
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (isEditing && existingApplication) {
      setFormData(existingApplication);
    }

    if (!isEditing) {
      setFormData(emptyApplication);
    }
  }, [existingApplication, isEditing]);

  function updateField(event) {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: "" }));
  }

  function validate() {
    const nextErrors = {};
    if (!formData.company.trim()) nextErrors.company = "Company is required.";
    if (!formData.jobTitle.trim())
      nextErrors.jobTitle = "Job title is required.";
    if (!formData.appliedDate)
      nextErrors.appliedDate = "Applied date is required.";
    if (
      formData.recruiterEmail &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.recruiterEmail)
    )
      nextErrors.recruiterEmail = "Enter a valid email address.";
    if (formData.jobUrl) {
      try {
        const url = new URL(formData.jobUrl);
        if (!["http:", "https:"].includes(url.protocol))
          throw new Error("Invalid protocol");
      } catch {
        nextErrors.jobUrl =
          "Enter a valid URL starting with http:// or https://.";
      }
    }
    return nextErrors;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    const saved = isEditing
      ? await updateApplication(id, formData)
      : await createApplication(formData);

    if (saved) {
      setFormData(emptyApplication);
      navigate("/applications");
    }
  }

  if (isEditing && !existingApplication) {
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
  }

  return (
    <>
      <div className="page-heading">
        <div>
          <Link className="back-link" to="/applications">
            &larr; Back to applications
          </Link>
          <p className="eyebrow">
            {isEditing ? "Update opportunity" : "New opportunity"}
          </p>
          <h1>{isEditing ? "Edit application" : "Add application"}</h1>
          <p className="subtitle">
            {isEditing
              ? "Keep the details of this opportunity up to date."
              : "Capture the details of a role you&apos;re pursuing."}
          </p>
        </div>
      </div>
      {error && (
        <div className="form-status error-status" role="alert">
          {error}
        </div>
      )}
      <form
        className="panel application-form"
        onSubmit={handleSubmit}
        noValidate
      >
        {fieldGroups.map((group, groupIndex) => (
          <div className="form-grid" key={groupIndex}>
            {group.map((field) => (
              <label
                className={`form-field${errors[field.name] ? " has-error" : ""}`}
                key={field.name}
              >
                <span>
                  {field.label}
                  {field.required && <em> *</em>}
                </span>
                {field.type === "select" ? (
                  <select
                    name={field.name}
                    value={formData[field.name]}
                    onChange={updateField}
                  >
                    {field.options.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                ) : (
                  <input
                    name={field.name}
                    type={field.type}
                    value={formData[field.name]}
                    onChange={updateField}
                    placeholder={field.placeholder}
                    required={field.required}
                  />
                )}
                {errors[field.name] && (
                  <small className="field-error">{errors[field.name]}</small>
                )}
              </label>
            ))}
          </div>
        ))}
        <label className="form-field full-field">
          <span>Notes</span>
          <textarea
            name="notes"
            value={formData.notes}
            onChange={updateField}
            rows="5"
            placeholder="Add follow-up reminders or interview notes"
          />
        </label>
        <div className="form-actions">
          <Link className="secondary-button" to="/applications">
            Cancel
          </Link>
          <button
            className="primary-button"
            type="submit"
            disabled={isSubmitting}
          >
            {isSubmitting
              ? "Saving..."
              : isEditing
                ? "Save changes"
                : "Save application"}
          </button>
        </div>
      </form>
    </>
  );
}

export default AddApplication;
