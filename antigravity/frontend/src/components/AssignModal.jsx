const MOCK_USERS = [
  { _id: '66f000000000000000000010', name: 'Alice (Marketing Manager)' },
  { _id: '66f000000000000000000011', name: 'Bob (Marketing Manager)' },
];

function AssignModal({ lead, onConfirm, onCancel, isSubmitting }) {
  if (!lead) return null;

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2 className="modal-title">Assign Lead</h2>
        <p>Assign <strong>{lead.leadName}</strong> to:</p>
        <div className="status-options">
          {MOCK_USERS.map((u) => (
            <button
              key={u._id}
              className="btn btn-primary"
              onClick={() => onConfirm(u._id)}
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Assigning...' : u.name}
            </button>
          ))}
        </div>
        <div className="form-actions">
          <button className="btn btn-secondary" onClick={onCancel}>Cancel</button>
        </div>
      </div>
    </div>
  );
}

export default AssignModal;