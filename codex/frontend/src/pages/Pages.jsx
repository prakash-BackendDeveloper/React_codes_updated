import { useEffect, useState } from "react";
import { createExpense, deleteCategory, deleteExpense, getDashboardSummary, getExpenses, getReportsSummary, normalizeExpense, updateCategory, updateExpense } from "../services/api";
import {
  Link,
  useLocation,
  useNavigate,
  useOutletContext,
} from "react-router-dom";

const money = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(Number(value) || 0);
const APP_TODAY = new Date().toLocaleDateString('en-CA');
const TODAY_LABEL = new Date(`${APP_TODAY}T00:00:00`).toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).toUpperCase();
const CURRENT_YEAR = Number(APP_TODAY.slice(0, 4));
const CURRENT_MONTH = Number(APP_TODAY.slice(5, 7)) - 1;
const MONTH_NAMES = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const niceDate = (value) =>
  value
    ? new Date(`${value}T00:00:00`).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : "";
function useAppData() {
  return useOutletContext();
}
function PageTitle({ eyebrow, title, description, action }) {
  return (
    <div className="page-heading">
      <div>
        <div className="eyebrow">{eyebrow}</div>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      {action}
    </div>
  );
}
function Button({ children, to, variant = "primary", ...props }) {
  return to ? (
    <Link className={`button ${variant}`} to={to} {...props}>
      {children}
    </Link>
  ) : (
    <button className={`button ${variant}`} {...props}>
      {children}
    </button>
  );
}
function StatCard({ label, value, change, icon, tone }) {
  return (
    <article className="stat-card">
      <div className="stat-top">
        <span>{label}</span>
        <span className={`stat-icon ${tone}`}>{icon}</span>
      </div>
      <strong>{value}</strong>
      {change && (
        <div className="stat-foot">
          <span className="trend">{change}</span>
        </div>
      )}
    </article>
  );
}
function ExpenseRows({ rows, onEdit, onDelete }) {
  if (!rows.length)
    return (
      <div className="empty-state">
        <span>⌕</span>
        <b>No expenses found.</b>
        <p>Try changing your search or filters.</p>
      </div>
    );
  return (
    <div className="expense-list">
      {rows.map((e) => (
        <div className="expense-row" key={e.id}>
          <span className={`expense-icon ${e.color || "mint"}`}>
            {e.icon || "₹"}
          </span>
          <div className="expense-main">
            <b>{e.title}</b>
            <small>
              {e.category}
              {e.description ? ` · ${e.description}` : ""}
            </small>
          </div>
          <span className="expense-date">{niceDate(e.date)}</span>
          <span className="payment-tag">{e.method}</span>
          <b className="expense-amount">−{money(e.amount)}</b>
          {onEdit ? (
            <div className="row-actions">
              <button onClick={() => onEdit(e)}>Edit</button>
              <button onClick={() => onDelete(e)}>Delete</button>
            </div>
          ) : null}
        </div>
      ))}
    </div>
  );
}
function BarChart({ expenses = [], monthlySummary }) {
  const months = Array.from({ length: 6 }, (_, i) => {
    const offset = CURRENT_MONTH - 5 + i;
    const year = CURRENT_YEAR + Math.floor(offset / 12);
    const month = (offset % 12 + 12) % 12;
    return {
      key: `${year}-${String(month + 1).padStart(2, "0")}`,
      label: MONTH_NAMES[month],
    };
  });
  const vals = months.map((item) => {
    if (monthlySummary) {
      return Number(monthlySummary.find((row) => row.month === item.key)?.amount || 0);
    }
    return expenses
      .filter((expense) => expense.date.startsWith(item.key))
      .reduce((sum, expense) => sum + Number(expense.amount), 0);
  });
  const max = Math.max(...vals, 1000);
  return (
    <div className="bar-chart">
      <div className="chart-y">
        <span>{money(max)}</span><span>{money(max * 0.75)}</span>
        <span>{money(max * 0.5)}</span><span>{money(max * 0.25)}</span><span>₹0</span>
      </div>
      <div className="chart-plot">
        <div className="chart-grid"><i /><i /><i /><i /><i /></div>
        <div className="bars">
          {vals.map((value, index) => (
            <div className={`bar-group ${index === 5 ? "current" : ""}`} key={months[index].key}>
              <span className="bar present" style={{ height: `${Math.max(value ? 4 : 1, (value / max) * 100)}%` }} />
            </div>
          ))}
        </div>
        <div className="chart-months">{months.map((item) => <span key={item.key}>{item.label}</span>)}</div>
      </div>
    </div>
  );
}function CategoryBars({ expenses = [], categories = [], summary }) {
  const summaries = summary
    ? summary.map((item) => ({ name: item.category, amount: Number(item.amount) })).slice(0, 5)
    : categories
        .map((category) => ({
          ...category,
          amount: expenses
            .filter((expense) => expense.category === category.name)
            .reduce((sum, expense) => sum + Number(expense.amount), 0),
        }))
        .filter((category) => category.amount > 0)
        .sort((a, b) => b.amount - a.amount)
        .slice(0, 5);
  const max = Math.max(...summaries.map((category) => category.amount), 1);
  return summaries.length ? (
    <div className="category-bars">
      {summaries.map((category, index) => (
        <div className="category-bar-row" key={category.name}>
          <span className={`mini-dot dot-${index % 5}`} /><span>{category.name}</span>
          <div className="track"><i style={{ width: `${(category.amount / max) * 100}%` }} /></div>
          <b>{money(category.amount)}</b>
        </div>
      ))}
    </div>
  ) : <div className="empty-state compact-empty">No category spending yet.</div>;
}function BudgetCard({ item, spent }) {
  const pct = item.budget
    ? Math.min(100, Math.round((spent / item.budget) * 100))
    : 0;
  return (
    <article className="budget-card">
      <div className="budget-card-head">
        <span className={`category-icon ${item.color}`}>{item.icon}</span>
        <button
          className="more-button"
          aria-label={`${item.name} budget options`}
        >
          •••
        </button>
      </div>
      <h3>{item.name}</h3>
      <div className="budget-numbers">
        <b>{money(spent)}</b>
        <span>of {money(item.budget)}</span>
      </div>
      <div className="progress">
        <i className={pct > 85 ? "warning" : ""} style={{ width: `${pct}%` }} />
      </div>
      <div className="budget-foot">
        <span>{pct}% used</span>
        <span>{money(Math.max(0, item.budget - spent))} left</span>
      </div>
    </article>
  );
}
export function Dashboard() {
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    getDashboardSummary()
      .then((data) => { if (active) setSummary(data); })
      .catch((requestError) => { if (active) setError(requestError.message || "Unable to load dashboard data."); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  if (loading) return <div className="panel empty-state" role="status">Loading dashboard...</div>;
  if (error) return <div className="api-error" role="alert">Unable to load dashboard data. {error}</div>;
  if (!summary) return <div className="api-error" role="alert">Unable to load dashboard data.</div>;

  const recent = (summary.recentExpenses || []).map(normalizeExpense);
  return (
    <>
      <PageTitle eyebrow={TODAY_LABEL} title="Good morning, Arjun 👋" description="Here’s what’s happening with your money today." action={<Button to="/add-expense">＋ Add expense</Button>} />
      <section className="stats-grid">
        <StatCard label="Total expenses" value={money(summary.totalExpenses)} icon="↗" tone="green" />
        <StatCard label="This month" value={money(summary.currentMonthExpenses)} icon="◷" tone="purple" />
        <StatCard label="Today's spend" value={money(summary.todayExpenses)} icon="⌁" tone="orange" />
        <StatCard label="Transactions" value={String(summary.transactionCount)} change={`Avg. ${money(summary.averageExpense)} per transaction`} icon="▤" tone="blue" />
      </section>
      <section className="dashboard-grid">
        <article className="panel spending-panel">
          <div className="panel-heading"><div><h2>Monthly spending</h2><p>Track your spending over the last six months</p></div></div>
          <div className="chart-legend"><span><i className="legend-now" /> Expenses</span></div>
          <BarChart monthlySummary={summary.monthlySummary || []} />
        </article>
        <article className="panel category-panel">
          <div className="panel-heading"><div><h2>Top categories</h2><p>Where your money goes</p></div><Link to="/categories" className="text-link">See all →</Link></div>
          <CategoryBars summary={summary.categorySummary || []} />
        </article>
      </section>
      <article className="panel recent-panel">
        <div className="panel-heading"><div><h2>Recent expenses</h2><p>Your latest transactions</p></div><Link className="text-link" to="/expenses">View all expenses →</Link></div>
        <ExpenseRows rows={recent} />
      </article>
    </>
  );
}export function ExpensesPage() {
  const { expenses, categories, refreshExpenses, expensesError, categoriesLoading } = useAppData();
  const navigate = useNavigate();
  const location = useLocation();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [month, setMonth] = useState("");
  const [sort, setSort] = useState("newest");
  const [rows, setRows] = useState([]);
  const [loadedKey, setLoadedKey] = useState("");
  const [error, setError] = useState("");
  const [deleting, setDeleting] = useState("");

  const requestKey = JSON.stringify([query, category, month, sort, expenses]);
  const loading = loadedKey !== requestKey;
  useEffect(() => {
    let active = true;
    const params = { search: query.trim(), category, month, sort };
    getExpenses(params)
      .then((result) => {
        if (active) {
          setRows(result.map(normalizeExpense));
          setError("");
          setLoadedKey(requestKey);
        }
      })
      .catch((requestError) => {
        if (active) {
          setError(requestError.message || "Unable to load expenses.");
          setLoadedKey(requestKey);
        }
      });
    return () => { active = false; };
  }, [query, category, month, sort, expenses, requestKey]);

  const edit = (expense) => navigate("/add-expense", { state: { expense } });
  const remove = async (expense) => {
    if (!window.confirm(`Are you sure you want to delete ${expense.title}?`)) return;
    setDeleting(expense.id);
    setError("");
    try {
      await deleteExpense(expense.id);
      await refreshExpenses();
      navigate("/expenses", {
        replace: true,
        state: { message: "Expense deleted successfully." },
      });
    } catch (requestError) {
      setError(requestError.message || "Unable to delete expense.");
    } finally {
      setDeleting("");
    }
  };

  return (
    <>
      <PageTitle
        eyebrow="YOUR MONEY, IN ONE PLACE"
        title="Expenses"
        description="Keep track of every purchase and stay on top of your spending."
        action={<Button to="/add-expense">＋ Add expense</Button>}
      />
      {location.state?.message && <div className="success-banner" role="status">✓ {location.state.message}</div>}
      {(error || expensesError) && <div className="api-error" role="alert">{error || expensesError}</div>}
      <div className="panel table-panel">
        <div className="table-toolbar">
          <label className="filter-search">
            ⌕ <input placeholder="Search title, category or notes..." value={query} onChange={(event) => setQuery(event.target.value)} />
          </label>
          <div className="filters">
            <select aria-label="Filter by category" value={category} onChange={(event) => setCategory(event.target.value)}>
              <option value="">{categoriesLoading ? "Loading categories..." : "All categories"}</option>
              {categories.map((item) => <option key={item.id} value={item.name}>{item.name}</option>)}
            </select>
            <input aria-label="Filter by month" type="month" value={month} onChange={(event) => setMonth(event.target.value)} />
            <select aria-label="Sort expenses" value={sort} onChange={(event) => setSort(event.target.value)}>
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="highest">Amount: High to Low</option>
              <option value="lowest">Amount: Low to High</option>
            </select>
            <button type="button" className="button secondary clear-filters" onClick={() => { setQuery(""); setCategory(""); setMonth(""); setSort("newest"); }}>Clear filters</button>
          </div>
        </div>
        <div className="table-labels"><span aria-hidden="true" /><span>EXPENSE</span><span>DATE</span><span>PAYMENT METHOD</span><span>AMOUNT</span><span>ACTIONS</span></div>
        {loading ? <div className="empty-state" role="status">Loading expenses...</div> : <ExpenseRows rows={rows} onEdit={edit} onDelete={(expense) => void remove(expense)} />}
        <div className="table-footer">
          Showing <b>{rows.length}</b> of <b>{expenses.length}</b> expenses
          {deleting && <span role="status">Deleting...</span>}
        </div>
      </div>
    </>
  );
}export function AddExpensePage() {
  const { refreshExpenses, categories, categoriesLoading, categoriesError } = useAppData();
  const navigate = useNavigate();
  const location = useLocation();
  const editing = location.state?.expense;
  const [form, setForm] = useState(() => editing ? {
    title: editing.title,
    amount: String(editing.amount),
    category: editing.category,
    date: String(editing.date).slice(0, 10),
    method: editing.method || editing.paymentMethod || "",
    description: editing.description || "",
  } : {
    title: "", amount: "", category: "", date: APP_TODAY, method: "", description: "",
  });
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState("");
  const [saving, setSaving] = useState(false);
  const update = (event) => setForm((current) => ({ ...current, [event.target.name]: event.target.value }));

  const submit = async (event) => {
    event.preventDefault();
    const next = {};
    if (!form.title.trim()) next.title = "Enter an expense title.";
    if (!form.amount || !Number.isFinite(Number(form.amount)) || Number(form.amount) <= 0) next.amount = "Enter an amount greater than 0.";
    if (!form.category) next.category = "Choose a category.";
    if (!form.date) next.date = "Choose a date.";
    if (!form.method) next.method = "Choose a payment method.";
    setErrors(next);
    setApiError("");
    if (Object.keys(next).length) return;

    const data = {
      title: form.title.trim(),
      amount: Number(form.amount),
      category: form.category,
      date: form.date,
      paymentMethod: form.method,
      description: form.description.trim(),
    };
    setSaving(true);
    try {
      if (editing?.id) await updateExpense(editing.id, data);
      else await createExpense(data);
      await refreshExpenses();
      navigate("/expenses", {
        replace: true,
        state: { message: editing ? "Expense updated successfully." : "Expense added successfully." },
      });
    } catch (requestError) {
      setApiError(requestError.message || "Unable to save expense.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <PageTitle eyebrow={editing ? "UPDATE A PURCHASE" : "RECORD A PURCHASE"} title={editing ? "Edit expense" : "Add an expense"} description="Capture the details now to understand your spending later." />
      {apiError && <div className="api-error" role="alert">{apiError}</div>}
      {categoriesError && <div className="api-error" role="alert">{categoriesError}</div>}
      <form className="panel expense-form" noValidate onSubmit={submit}>
        <div className="form-section">
          <span className="form-step">01</span>
          <div className="form-fields">
            <h2>Expense details</h2><p>What did you spend money on?</p>
            <div className="field-grid">
              <label className="wide">Expense title<input name="title" value={form.title} onChange={update} placeholder="e.g. Chennai Metro" aria-invalid={!!errors.title} />{errors.title && <small className="field-error">{errors.title}</small>}</label>
              <label>Amount<div className="amount-input"><span>₹</span><input name="amount" type="number" min="0.01" step="0.01" value={form.amount} onChange={update} placeholder="0.00" aria-invalid={!!errors.amount} /></div>{errors.amount && <small className="field-error">{errors.amount}</small>}</label>
              <label>Category<select name="category" value={form.category} onChange={update} aria-invalid={!!errors.category} disabled={categoriesLoading || categories.length === 0}><option value="">{categoriesLoading ? "Loading categories..." : "Select a category"}</option>{categories.map((item) => <option key={item.id} value={item.name}>{item.name}</option>)}</select>{errors.category && <small className="field-error">{errors.category}</small>}</label>
              <label>Date<input name="date" type="date" value={form.date} onChange={update} aria-invalid={!!errors.date} />{errors.date && <small className="field-error">{errors.date}</small>}</label>
              <label>Payment method<select name="method" value={form.method} onChange={update} aria-invalid={!!errors.method}><option value="">Choose payment method</option>{["UPI", "Cash", "Debit Card", "Credit Card", "Net Banking"].map((method) => <option key={method}>{method}</option>)}</select>{errors.method && <small className="field-error">{errors.method}</small>}</label>
              <label className="wide">Description <span className="optional">Optional</span><textarea name="description" rows="3" value={form.description} onChange={update} placeholder="Add a note about this expense..." /></label>
            </div>
          </div>
        </div>
        <div className="form-actions"><Button to="/expenses" variant="secondary">Cancel</Button><button className="button primary" type="submit" disabled={saving || categoriesLoading || categories.length === 0}>{saving ? "Saving..." : editing ? "Save changes" : "Save expense"} <span>→</span></button></div>
      </form>
    </>
  );
}export function CategoriesPage() {
  const { categories, expenses, refreshCategories, createCategory, categoriesLoading, categoriesError, expensesError } = useAppData();
  const [adding, setAdding] = useState(false);
  const [editingId, setEditingId] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [feedback, setFeedback] = useState("");
  const [saving, setSaving] = useState(false);

  const startAdd = () => { setEditingId(""); setName(""); setError(""); setAdding(true); };
  const startEdit = (category) => {
    if (expenses.some((expense) => expense.category === category.name)) {
      setError("This category is used by expenses and cannot be renamed safely.");
      setFeedback("");
      return;
    }
    setEditingId(category.id);
    setName(category.name);
    setError("");
    setFeedback("");
    setAdding(true);
  };
  const cancel = () => { setAdding(false); setEditingId(""); setName(""); setError(""); };
  const save = async (event) => {
    event.preventDefault();
    const clean = name.trim();
    if (!clean) { setError("Enter a category name."); return; }
    setSaving(true); setError(""); setFeedback("");
    try {
      if (editingId) await updateCategory(editingId, { name: clean });
      else await createCategory({ name: clean });
      await refreshCategories();
      setName(""); setEditingId(""); setAdding(false);
      setFeedback(editingId ? "Category updated successfully." : "Category added successfully.");
    } catch (requestError) {
      setError(requestError.message || "Unable to save category.");
    } finally { setSaving(false); }
  };
  const remove = async (category) => {
    if (!window.confirm(`Delete the ${category.name} category?`)) return;
    setError(""); setFeedback("");
    try {
      await deleteCategory(category.id);
      await refreshCategories();
      setFeedback("Category deleted successfully.");
    } catch (requestError) {
      setError(requestError.message || "Unable to delete category.");
    }
  };

  return <>
    <PageTitle eyebrow="ORGANIZE YOUR SPENDING" title="Categories" description="Manage categories used to organize your expenses." action={<Button onClick={startAdd}>＋ New category</Button>} />
    {feedback && <div className="success-banner" role="status">✓ {feedback}</div>}
    {(error || categoriesError || expensesError) && <div className="api-error" role="alert">{error || categoriesError || expensesError}</div>}
    {adding && <form className="category-add-form" onSubmit={save}><label>Category name<input value={name} onChange={(event) => setName(event.target.value)} placeholder="e.g. Subscriptions" autoFocus /></label><button className="button primary" disabled={saving}>{saving ? "Saving..." : editingId ? "Save changes" : "Add category"}</button><button type="button" className="button secondary" onClick={cancel}>Cancel</button></form>}
    {categoriesLoading ? <div className="panel empty-state" role="status">Loading categories...</div> : categories.length === 0 ? <div className="panel empty-state"><b>No categories available.</b><p>Add a category to organize your expenses.</p></div> : <div className="category-card-grid">{categories.map((category) => { const items = expenses.filter((expense) => expense.category === category.name); const amount = items.reduce((sum, expense) => sum + Number(expense.amount), 0); return <article className="panel category-card" key={category.id}><div className="category-card-top"><span className={`category-icon ${category.color}`}>{category.icon}</span><div className="row-actions"><button type="button" onClick={() => startEdit(category)} title={items.length ? "Categories used by expenses cannot be renamed safely" : "Edit category"}>Edit</button><button type="button" className="text-button danger" onClick={() => void remove(category)}>Delete</button></div></div><h2>{category.name}</h2><p>{items.length} expense{items.length === 1 ? "" : "s"}</p><div className="category-card-bottom"><strong>{money(amount)}</strong><span>spent</span></div></article>; })}</div>}
  </>;
}export function BudgetsPage() {
  const { categories, expenses } = useAppData();
  const monthly = expenses.filter((expense) => expense.date.startsWith(APP_TODAY.slice(0, 7)));
  const totalBudget = categories.reduce((sum, category) => sum + Number(category.budget || 0), 0);
  const totalSpent = monthly.reduce((sum, expense) => sum + Number(expense.amount), 0);
  return <>
    <PageTitle eyebrow="PLAN WITH CONFIDENCE" title="Budgets" description="Simple monthly category limits to help you stay on track." />
    <section className="budget-summary"><div><span>MONTHLY BUDGET</span><b>{money(totalBudget)}</b><small>Across {categories.filter((category) => category.budget > 0).length} categories</small></div><div><span>SPENT SO FAR</span><b>{money(totalSpent)}</b><small className="good-text">This month</small></div><div><span>STILL AVAILABLE</span><b>{money(Math.max(0, totalBudget - totalSpent))}</b><small>Current month</small></div></section>
    <div className="section-row"><div><h2>Category budgets</h2><p>Monthly budget and current month spending</p></div></div>
    {categories.length === 0 ? <div className="panel empty-state"><b>No budget data available.</b><p>Add categories to see monthly budgets here.</p></div> : <div className="budget-card-grid">{categories.map((category) => <BudgetCard key={category.name} item={category} spent={monthly.filter((expense) => expense.category === category.name).reduce((sum, expense) => sum + Number(expense.amount), 0)} />)}</div>}
  </>;
}export function ReportsPage() {
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    getReportsSummary()
      .then((data) => { if (active) setSummary(data); })
      .catch((requestError) => { if (active) setError(requestError.message || "Unable to load report data."); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  if (loading) return <div className="panel empty-state" role="status">Loading reports...</div>;
  if (error) return <div className="api-error" role="alert">Unable to load report data. {error}</div>;
  if (!summary) return <div className="api-error" role="alert">Unable to load report data.</div>;

  const highestExpenses = (summary.highestExpenses || []).map(normalizeExpense);
  const paymentMethods = summary.paymentMethodSummary || [];
  const total = Number(summary.totalExpense) || 0;
  return (
    <>
      <PageTitle eyebrow="UNDERSTAND YOUR HABITS" title="Reports" description="Your spending at a glance, based on recorded expenses." />
      <section className="report-stats">
        <StatCard label="Total expenses" value={money(total)} icon="↗" tone="green" />
        <StatCard label="Transactions" value={String(summary.transactionCount || 0)} icon="◷" tone="purple" />
        <StatCard label="Largest expense" value={money(highestExpenses[0]?.amount || 0)} icon="◇" tone="orange" />
      </section>
      <section className="dashboard-grid reports-grid">
        <article className="panel spending-panel">
          <div className="panel-heading"><div><h2>Monthly spending</h2><p>Recorded monthly totals</p></div></div>
          <BarChart monthlySummary={summary.monthlySummary || []} />
        </article>
        <article className="panel">
          <div className="panel-heading"><div><h2>Category spending</h2><p>All recorded expenses</p></div></div>
          <CategoryBars summary={summary.categorySummary || []} />
        </article>
      </section>
      <section className="dashboard-grid report-bottom">
        <article className="panel">
          <div className="panel-heading"><div><h2>Payment methods</h2><p>All recorded expenses</p></div></div>
          <div className="payment-report">
            {paymentMethods.length ? paymentMethods.map((item, index) => (
              <div className="pay-row" key={item.paymentMethod}>
                <div><span className={`mini-dot dot-${index % 5}`} />{item.paymentMethod}<b>{money(item.amount)}</b></div>
                <div className="track"><i style={{ width: `${total ? (Number(item.amount) / total) * 100 : 0}%` }} /></div>
              </div>
            )) : <div className="empty-state compact-empty">No payment data yet.</div>}
          </div>
        </article>
        <article className="panel">
          <div className="panel-heading"><div><h2>Highest expenses</h2><p>Top recorded transactions</p></div></div>
          <ExpenseRows rows={highestExpenses} />
        </article>
      </section>
    </>
  );
}

