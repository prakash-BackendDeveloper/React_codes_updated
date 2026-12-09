export const navItems = [
  { label: 'Dashboard', to: '/dashboard' }, { label: 'Expenses', to: '/expenses' },
  { label: 'Add Expense', to: '/add-expense' }, { label: 'Categories', to: '/categories' },
  { label: 'Budgets', to: '/budgets' }, { label: 'Reports', to: '/reports' },
];
export const categories = [
  { name: 'Food', icon: '\u{1F35B}', color: 'mint', budget: 10000 },
  { name: 'Travel', icon: '\u{1F687}', color: 'lavender', budget: 8000 },
  { name: 'Shopping', icon: '\u{1F6CD}', color: 'peach', budget: 12000 },
  { name: 'Bills', icon: '\u26A1', color: 'yellow', budget: 7000 },
  { name: 'Entertainment', icon: '\u{1F3AC}', color: 'rose', budget: 4000 },
  { name: 'Health', icon: '\u2661', color: 'blue', budget: 5000 },
  { name: 'Education', icon: '\u{1F4DA}', color: 'lavender', budget: 5000 },
  { name: 'Groceries', icon: '\u{1F6D2}', color: 'mint', budget: 10000 },
  { name: 'Rent', icon: '\u{1F3E0}', color: 'peach', budget: 18000 },
  { name: 'Other', icon: '\u2726', color: 'yellow', budget: 5000 },
];
const today = new Date();
const date = (day) => `${today.getFullYear()}-${String(today.getMonth()+1).padStart(2,'0')}-${String(day).padStart(2,'0')}`;
export const initialExpenses = [
  { id: 'e1', title: 'Swiggy', amount: 450, category: 'Food', date: date(today.getDate()), method: 'UPI', description: 'Dinner delivery', icon: '\u{1F35B}', color: 'mint' },
  { id: 'e2', title: 'Chennai Metro', amount: 120, category: 'Travel', date: date(today.getDate()), method: 'UPI', description: 'Office travel', icon: '\u{1F687}', color: 'lavender' },
  { id: 'e3', title: 'Zomato', amount: 680, category: 'Food', date: date(Math.max(1,today.getDate()-1)), method: 'UPI', description: 'Lunch with friends', icon: '\u{1F35B}', color: 'mint' },
  { id: 'e4', title: 'Amazon India', amount: 1899, category: 'Shopping', date: date(Math.max(1,today.getDate()-2)), method: 'Credit Card', description: 'Home essentials', icon: '\u{1F6CD}', color: 'peach' },
  { id: 'e5', title: 'Airtel', amount: 799, category: 'Bills', date: date(Math.max(1,today.getDate()-3)), method: 'UPI', description: 'Monthly mobile recharge', icon: '\u26A1', color: 'yellow' },
  { id: 'e6', title: 'Apollo Pharmacy', amount: 560, category: 'Health', date: date(Math.max(1,today.getDate()-4)), method: 'Debit Card', description: 'Prescription refill', icon: '\u2661', color: 'blue' },
  { id: 'e7', title: 'PVR Cinemas', amount: 649, category: 'Entertainment', date: date(Math.max(1,today.getDate()-5)), method: 'UPI', description: 'Weekend movie', icon: '\u{1F3AC}', color: 'rose' },
  { id: 'e8', title: 'TANGEDCO Electricity', amount: 1450, category: 'Bills', date: date(Math.max(1,today.getDate()-6)), method: 'Net Banking', description: 'Electricity bill', icon: '\u26A1', color: 'yellow' },
  { id: 'e9', title: 'DMart', amount: 1280, category: 'Groceries', date: date(Math.max(1,today.getDate()-7)), method: 'UPI', description: 'Weekly groceries', icon: '\u{1F6D2}', color: 'mint' },
  { id: 'e10', title: 'Uber', amount: 320, category: 'Travel', date: date(Math.max(1,today.getDate()-8)), method: 'UPI', description: 'Ride to the station', icon: '\u{1F687}', color: 'lavender' },
  { id: 'e11', title: 'Saravana Bhavan', amount: 540, category: 'Food', date: date(Math.max(1,today.getDate()-9)), method: 'Cash', description: 'Family breakfast', icon: '\u{1F35B}', color: 'mint' },
  { id: 'e12', title: 'Udemy', amount: 899, category: 'Education', date: date(Math.max(1,today.getDate()-10)), method: 'Debit Card', description: 'JavaScript course', icon: '\u{1F4DA}', color: 'lavender' },
];
