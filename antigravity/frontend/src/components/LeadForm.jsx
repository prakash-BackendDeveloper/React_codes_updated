import { useState, useEffect } from 'react';

const defaultForm = {
  campaignId: '',
  leadName: '',
  email: '',
  phone: '',
};

function LeadForm({ initialData, onSubmit, onCancel, isSubmitting }) {
  const [form, setForm] = useState(defaultForm);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setForm({
        campaignId: initialData.campaignId?._id || initialData.campaignId || '',
        leadName: initialData.leadName || '',
        email: initialData.email || '',
        phone: initialData.phone || '',
      });
    }
  }, [initialData]);

  const validate = () => {
    const e = {};
    if (!form.campaignId.trim()) e.campaignId = 'Campaign ID is required';
    if (!form.leadName.trim()) e.leadName = 'Lead name is required';
    if (!form.phone.trim()) e.phone = 'Phone number is required';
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
    onSubmit(form);
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label>Campaign ID</label>
        <input name="campaignId" value={form.campaignId} onChange={handleChange} placeholder="MongoDB ObjectId of campaign" />
        {errors.campaignId && <span className="form-error">{errors.campaignId}</span>}
      </div>
      <div className="form-group">
        <label>Lead Name</label>
        <input name="leadName" value={form.leadName} onChange={handleChange} placeholder="Full name" />
        {errors.leadName && <span className="form-error">{errors.leadName}</span>}
      </div>
      <div className="form-group">
        <label>Email (optional)</label>
        <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="email@example.com" />
      </div>
      <div className="form-group">
        <label>Phone</label>
        <input name="phone" value={form.phone} onChange={handleChange} placeholder="+91 99999 99999" />
        {errors.phone && <span className="form-error">{errors.phone}</span>}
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

export default LeadForm;