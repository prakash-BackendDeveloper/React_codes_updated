import { useState, useEffect } from 'react';

const PLATFORMS = ['Google Ads', 'Facebook', 'Instagram', 'Other'];
const STATUSES = ['Active', 'Paused', 'Completed'];

const defaultForm = {
  clientId: '',
  campaignName: '',
  platform: '',
  budget: '',
  startDate: '',
  endDate: '',
  status: 'Active',
};

function CampaignForm({ initialData, onSubmit, onCancel, isSubmitting }) {
  const [form, setForm] = useState(defaultForm);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setForm({
        clientId: initialData.clientId?._id || initialData.clientId || '',
        campaignName: initialData.campaignName || '',
        platform: initialData.platform || '',
        budget: initialData.budget ?? '',
        startDate: initialData.startDate ? initialData.startDate.slice(0, 10) : '',
        endDate: initialData.endDate ? initialData.endDate.slice(0, 10) : '',
        status: initialData.status || 'Active',
      });
    }
  }, [initialData]);

  const validate = () => {
    const e = {};
    if (!form.clientId.trim()) e.clientId = 'Client ID is required';
    if (!form.campaignName.trim()) e.campaignName = 'Campaign name is required';
    if (!form.platform) e.platform = 'Platform is required';
    if (form.budget === '' || isNaN(Number(form.budget)) || Number(form.budget) < 0)
      e.budget = 'Budget must be a non-negative number';
    if (!form.startDate) e.startDate = 'Start date is required';
    if (!form.endDate) e.endDate = 'End date is required';
    if (form.startDate && form.endDate && form.endDate < form.startDate)
      e.endDate = 'End date cannot be before start date';
    return e;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const e2 = validate();
    if (Object.keys(e2).length > 0) { setErrors(e2); return; }
    onSubmit({ ...form, budget: Number(form.budget) });
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label>Client ID</label>
        <input name="clientId" value={form.clientId} onChange={handleChange} placeholder="MongoDB ObjectId of client" />
        {errors.clientId && <span className="form-error">{errors.clientId}</span>}
      </div>
      <div className="form-group">
        <label>Campaign Name</label>
        <input name="campaignName" value={form.campaignName} onChange={handleChange} placeholder="Campaign name" />
        {errors.campaignName && <span className="form-error">{errors.campaignName}</span>}
      </div>
      <div className="form-group">
        <label>Platform</label>
        <select name="platform" value={form.platform} onChange={handleChange}>
          <option value="">Select platform</option>
          {PLATFORMS.map((p) => <option key={p} value={p}>{p}</option>)}
        </select>
        {errors.platform && <span className="form-error">{errors.platform}</span>}
      </div>
      <div className="form-group">
        <label>Budget ($)</label>
        <input type="number" name="budget" value={form.budget} onChange={handleChange} min="0" />
        {errors.budget && <span className="form-error">{errors.budget}</span>}
      </div>
      <div className="form-group">
        <label>Start Date</label>
        <input type="date" name="startDate" value={form.startDate} onChange={handleChange} />
        {errors.startDate && <span className="form-error">{errors.startDate}</span>}
      </div>
      <div className="form-group">
        <label>End Date</label>
        <input type="date" name="endDate" value={form.endDate} onChange={handleChange} />
        {errors.endDate && <span className="form-error">{errors.endDate}</span>}
      </div>
      <div className="form-group">
        <label>Status</label>
        <select name="status" value={form.status} onChange={handleChange}>
          {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>
      <div className="form-actions">
        <button type="button" className="btn btn-secondary" onClick={onCancel}>Cancel</button>
        <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
          {isSubmitting ? 'Saving...' : 'Save'}
        </button>
      </div>
    </form>
  );
}

export default CampaignForm;