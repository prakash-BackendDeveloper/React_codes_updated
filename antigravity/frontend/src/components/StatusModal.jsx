const VALID_TRANSITIONS = {
  New: ['Contacted', 'Lost'],
  Contacted: ['Qualified', 'Lost'],
  Qualified: ['Converted', 'Lost'],
  Converted: [],
  Lost: ['New', 'Contacted'],
};

function StatusModal({ lead, onConfirm, onCancel, isSubmitting }) {
  if (!lead) return null;
  const options = VALID_TRANSITIONS[lead.status] || [];

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2 className="modal-title">Change Status</h2>
        <p>Current status: <strong>{lead.status}</strong></p>
        {options.length === 0 ? (
          <p className="text-muted">This lead is in a terminal state and cannot be advanced further.</p>
        ) : (
          <div className="status-options">
            {options.map((s) => (
              <button
                key={s}
                className="btn btn-primary"
                onClick={() => onConfirm(s)}
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Updating...' : `Move to ${s}`}
              </button>
            ))}
          </div>
        )}
        <div className="form-actions">
          <button className="btn btn-secondary" onClick={onCancel}>Cancel</button>
        </div>
      </div>
    </div>
  );
}

export default StatusModal;