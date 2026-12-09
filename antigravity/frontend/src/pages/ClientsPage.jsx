import PageHeader from '../components/PageHeader';

const MOCK_CLIENTS = [
  { _id: '1', companyName: 'Acme Corp', contactPerson: 'John Smith', email: 'john@acme.com', phone: '+91 98765 43210' },
  { _id: '2', companyName: 'Beta Solutions', contactPerson: 'Priya Rao', email: 'priya@beta.com', phone: '+91 87654 32109' },
];

function ClientsPage() {
  return (
    <div className="page">
      <PageHeader title="Clients" subtitle="Manage your client accounts" />
      <div className="card">
        <table className="table">
          <thead>
            <tr>
              <th>Company</th>
              <th>Contact Person</th>
              <th>Email</th>
              <th>Phone</th>
            </tr>
          </thead>
          <tbody>
            {MOCK_CLIENTS.map((c) => (
              <tr key={c._id}>
                <td>{c.companyName}</td>
                <td>{c.contactPerson}</td>
                <td>{c.email}</td>
                <td>{c.phone}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ClientsPage;