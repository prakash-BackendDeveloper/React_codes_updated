import { useState, useEffect } from 'react';
import PageHeader from '../components/PageHeader';
import CampaignForm from '../components/CampaignForm';
import {
  getCampaigns,
  createCampaign,
  updateCampaign,
  deleteCampaign,
} from '../services/campaignService';

function CampaignsPage() {
  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editTarget, setEditTarget] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const loadCampaigns = async () => {
    try {
      setLoading(true);
      setError('');
      const res = await getCampaigns();
      setCampaigns(res.data.data);
    } catch (err) {
      setError('Failed to load campaigns.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadCampaigns(); }, []);

  const handleCreate = () => { setEditTarget(null); setShowForm(true); };
  const handleEdit = (c) => { setEditTarget(c); setShowForm(true); };
  const handleCancel = () => { setShowForm(false); setEditTarget(null); };

  const handleSubmit = async (formData) => {
    try {
      setIsSubmitting(true);
      if (editTarget) {
        await updateCampaign(editTarget._id, formData);
      } else {
        await createCampaign(formData);
      }
      setShowForm(false);
      setEditTarget(null);
      await loadCampaigns();
    } catch (err) {
      alert(err.response?.data?.message || 'Save failed');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this campaign?')) return;
    try {
      await deleteCampaign(id);
      await loadCampaigns();
    } catch (err) {
      alert(err.response?.data?.message || 'Delete failed');
    }
  };

  return (
    <div className="page">
      <PageHeader
        title="Campaigns"
        subtitle="Manage advertising campaigns"
        action={
          !showForm && (
            <button className="btn btn-primary" onClick={handleCreate}>
              + New Campaign
            </button>
          )
        }
      />

      {showForm && (
        <div className="card">
          <h2 className="card-title">{editTarget ? 'Edit Campaign' : 'New Campaign'}</h2>
          <CampaignForm
            initialData={editTarget}
            onSubmit={handleSubmit}
            onCancel={handleCancel}
            isSubmitting={isSubmitting}
          />
        </div>
      )}

      {loading && <p className="text-muted">Loading campaigns...</p>}
      {error && <div className="alert alert-error">{error}</div>}

      {!loading && !error && (
        <div className="card">
          {campaigns.length === 0 ? (
            <p className="text-muted">No campaigns yet. Create one to get started.</p>
          ) : (
            <table className="table">
              <thead>
                <tr>
                  <th>Campaign</th>
                  <th>Client</th>
                  <th>Platform</th>
                  <th>Budget</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {campaigns.map((c) => (
                  <tr key={c._id}>
                    <td>{c.campaignName}</td>
                    <td>{c.clientId?.companyName || '-'}</td>
                    <td>{c.platform}</td>
                    <td>Rs.{c.budget?.toLocaleString()}</td>
                    <td><span className={`badge badge-${c.status.toLowerCase()}`}>{c.status}</span></td>
                    <td>
                      <button className="btn btn-sm btn-secondary" onClick={() => handleEdit(c)}>Edit</button>{' '}
                      <button className="btn btn-sm btn-danger" onClick={() => handleDelete(c._id)}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
    </div>
  );
}

export default CampaignsPage;