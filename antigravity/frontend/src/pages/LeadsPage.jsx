import { useState, useEffect } from 'react';
import PageHeader from '../components/PageHeader';
import LeadForm from '../components/LeadForm';
import StatusModal from '../components/StatusModal';
import AssignModal from '../components/AssignModal';
import {
  getLeads,
  createLead,
  updateLeadStatus,
  assignLead,
} from '../services/leadService';

function LeadsPage() {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [statusTarget, setStatusTarget] = useState(null);
  const [assignTarget, setAssignTarget] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const loadLeads = async () => {
    try {
      setLoading(true);
      setError('');
      const res = await getLeads();
      setLeads(res.data.data);
    } catch (err) {
      setError('Failed to load leads.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadLeads(); }, []);

  const handleCreate = async (formData) => {
    try {
      setIsSubmitting(true);
      await createLead(formData);
      setShowForm(false);
      await loadLeads();
    } catch (err) {
      alert(err.response?.data?.message || 'Create failed');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleStatusConfirm = async (newStatus) => {
    try {
      setIsSubmitting(true);
      await updateLeadStatus(statusTarget._id, newStatus);
      setStatusTarget(null);
      await loadLeads();
    } catch (err) {
      alert(err.response?.data?.message || 'Status update failed');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleAssignConfirm = async (userId) => {
    try {
      setIsSubmitting(true);
      await assignLead(assignTarget._id, userId);
      setAssignTarget(null);
      await loadLeads();
    } catch (err) {
      alert(err.response?.data?.message || 'Assignment failed');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="page">
      <PageHeader
        title="Leads"
        subtitle="Manage the lead lifecycle"
        action={
          !showForm && (
            <button className="btn btn-primary" onClick={() => setShowForm(true)}>
              + New Lead
            </button>
          )
        }
      />

      {showForm && (
        <div className="card">
          <h2 className="card-title">New Lead</h2>
          <LeadForm onSubmit={handleCreate} onCancel={() => setShowForm(false)} isSubmitting={isSubmitting} />
        </div>
      )}

      {loading && <p className="text-muted">Loading leads...</p>}
      {error && <div className="alert alert-error">{error}</div>}

      {!loading && !error && (
        <div className="card">
          {leads.length === 0 ? (
            <p className="text-muted">No leads yet. Create one to get started.</p>
          ) : (
            <table className="table">
              <thead>
                <tr>
                  <th>Lead Name</th>
                  <th>Phone</th>
                  <th>Email</th>
                  <th>Campaign</th>
                  <th>Client</th>
                  <th>Assigned To</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {leads.map((l) => (
                  <tr key={l._id}>
                    <td>{l.leadName}</td>
                    <td>{l.phone}</td>
                    <td>{l.email || '-'}</td>
                    <td>{l.campaignId?.campaignName || '-'}</td>
                    <td>{l.clientId?.companyName || '-'}</td>
                    <td>{l.assignedTo?.name || 'Unassigned'}</td>
                    <td><span className={`badge badge-${l.status.toLowerCase()}`}>{l.status}</span></td>
                    <td>
                      <button className="btn btn-sm btn-secondary" onClick={() => setStatusTarget(l)}>Status</button>{' '}
                      <button className="btn btn-sm btn-secondary" onClick={() => setAssignTarget(l)}>Assign</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}

      {statusTarget && (
        <StatusModal
          lead={statusTarget}
          onConfirm={handleStatusConfirm}
          onCancel={() => setStatusTarget(null)}
          isSubmitting={isSubmitting}
        />
      )}

      {assignTarget && (
        <AssignModal
          lead={assignTarget}
          onConfirm={handleAssignConfirm}
          onCancel={() => setAssignTarget(null)}
          isSubmitting={isSubmitting}
        />
      )}
    </div>
  );
}

export default LeadsPage;