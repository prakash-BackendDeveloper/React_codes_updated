import { useState, useEffect } from 'react';
import PageHeader from '../components/PageHeader';
import { getDashboardAnalytics } from '../services/analyticsService';

function MetricCard({ label, value, highlight }) {
  return (
    <div className={`metric-card${highlight ? ' metric-card--highlight' : ''}`}>
      <div className="metric-value">{value}</div>
      <div className="metric-label">{label}</div>
    </div>
  );
}

const defaultData = {
  campaigns: { total: 0, active: 0, paused: 0, completed: 0, totalBudget: 0 },
  leads: { total: 0, new: 0, contacted: 0, qualified: 0, converted: 0, lost: 0, conversionRate: 0 },
};

function DashboardPage() {
  const [data, setData] = useState(defaultData);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadAnalytics = async () => {
      try {
        setLoading(true);
        setError('');
        const response = await getDashboardAnalytics();
        setData(response.data.data);
      } catch (err) {
        setError('Failed to load analytics. Please ensure the backend is running.');
      } finally {
        setLoading(false);
      }
    };

    loadAnalytics();
  }, []);

  const formatBudget = (amount) =>
    new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);

  return (
    <div className="page">
      <PageHeader
        title="Dashboard"
        subtitle="Real-time overview from MongoDB"
      />

      {loading && <p className="text-muted">Loading analytics...</p>}

      {error && (
        <div className="alert alert-error">{error}</div>
      )}

      {!loading && !error && (
        <>
          <section className="dashboard-section">
            <h2 className="section-title">Campaign Metrics</h2>
            <div className="metrics-grid">
              <MetricCard label="Total Campaigns" value={data.campaigns.total} />
              <MetricCard label="Active" value={data.campaigns.active} highlight />
              <MetricCard label="Paused" value={data.campaigns.paused} />
              <MetricCard label="Completed" value={data.campaigns.completed} />
              <MetricCard label="Total Budget" value={formatBudget(data.campaigns.totalBudget)} />
            </div>
          </section>

          <section className="dashboard-section">
            <h2 className="section-title">Lead Metrics</h2>
            <div className="metrics-grid">
              <MetricCard label="Total Leads" value={data.leads.total} />
              <MetricCard label="New" value={data.leads.new} />
              <MetricCard label="Contacted" value={data.leads.contacted} />
              <MetricCard label="Qualified" value={data.leads.qualified} />
              <MetricCard label="Converted" value={data.leads.converted} highlight />
              <MetricCard label="Lost" value={data.leads.lost} />
              <MetricCard label="Conversion Rate" value={`${data.leads.conversionRate}%`} highlight />
            </div>
          </section>
        </>
      )}
    </div>
  );
}

export default DashboardPage;