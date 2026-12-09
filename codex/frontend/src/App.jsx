import { useCallback, useEffect, useState } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout";
import { categories as categoryDisplayDefaults } from "./data/mockData";
import {
  createCategory,
  getCategories,
  getExpenses,
  normalizeExpense,
} from "./services/api";
import { AddExpensePage, BudgetsPage, CategoriesPage, Dashboard, ExpensesPage, ReportsPage } from "./pages/Pages";
import "./styles.css";

const toCategory = (item) => {
  const defaults = categoryDisplayDefaults.find((category) => category.name === item.name);
  return {
    ...defaults,
    ...item,
    id: item._id,
    icon: item.icon || defaults?.icon || "✦",
    color: item.color || defaults?.color || "blue",
    budget: defaults?.budget || 0,
  };
};

export default function App() {
  const [expenses, setExpenses] = useState([]);
  const [categories, setCategories] = useState([]);
  const [expensesLoading, setExpensesLoading] = useState(true);
  const [categoriesLoading, setCategoriesLoading] = useState(true);
  const [expensesError, setExpensesError] = useState("");
  const [categoriesError, setCategoriesError] = useState("");

  const refreshExpenses = useCallback(async () => {
    try {
      const result = await getExpenses();
      const items = result.map(normalizeExpense);
      setExpenses(items);
      setExpensesError("");
      return items;
    } catch (error) {
      setExpensesError(error.message);
      throw error;
    } finally {
      setExpensesLoading(false);
    }
  }, []);

  const refreshCategories = useCallback(async () => {
    try {
      const result = await getCategories();
      const items = result.map(toCategory);
      setCategories(items);
      setCategoriesError("");
      return items;
    } catch (error) {
      setCategoriesError(error.message);
      throw error;
    } finally {
      setCategoriesLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    getExpenses()
      .then((result) => { if (active) { setExpenses(result.map(normalizeExpense)); setExpensesError(""); } })
      .catch((error) => { if (active) setExpensesError(error.message); })
      .finally(() => { if (active) setExpensesLoading(false); });
    getCategories()
      .then((result) => { if (active) { setCategories(result.map(toCategory)); setCategoriesError(""); } })
      .catch((error) => { if (active) setCategoriesError(error.message); })
      .finally(() => { if (active) setCategoriesLoading(false); });
    return () => { active = false; };
  }, []);

  const appData = {
    expenses,
    setExpenses,
    categories,
    setCategories,
    expensesLoading,
    categoriesLoading,
    expensesError,
    categoriesError,
    refreshExpenses,
    refreshCategories,
    createCategory,
  };

  return <Routes><Route element={<Layout appData={appData} />}><Route index element={<Navigate to="/dashboard" replace />} /><Route path="dashboard" element={<Dashboard />} /><Route path="expenses" element={<ExpensesPage />} /><Route path="add-expense" element={<AddExpensePage />} /><Route path="categories" element={<CategoriesPage />} /><Route path="budgets" element={<BudgetsPage />} /><Route path="reports" element={<ReportsPage />} /><Route path="*" element={<Navigate to="/dashboard" replace />} /></Route></Routes>;
}






