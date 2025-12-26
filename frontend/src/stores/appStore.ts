import { createSignal, createMemo } from "solid-js";

export interface Transaction {
  id: string;
  name: string;
  amount: number;
  frequency: number; // per year
  isIncome: boolean;
  description?: string;
  account?: string;
  labels?: string[];
}

export type FrequencyView = "daily" | "weekly" | "monthly" | "yearly";

const frequencyDivisors: Record<FrequencyView, number> = {
  daily: 365,
  weekly: 52,
  monthly: 12,
  yearly: 1,
};

// Sample transaction data
const sampleTransactions: Transaction[] = [
  {
    id: "1",
    name: "Salary",
    amount: 75000,
    frequency: 12,
    isIncome: true,
    description: "Monthly salary",
    account: "Chase Checking",
    labels: ["work"],
  },
  {
    id: "2",
    name: "Rent",
    amount: 1800,
    frequency: 12,
    isIncome: false,
    description: "Monthly rent payment",
    account: "Chase Checking",
    labels: ["housing"],
  },
  {
    id: "3",
    name: "Groceries",
    amount: 400,
    frequency: 12,
    isIncome: false,
    description: "Monthly groceries",
    account: "Credit Card",
    labels: ["food"],
  },
  {
    id: "4",
    name: "Netflix",
    amount: 15.99,
    frequency: 12,
    isIncome: false,
    description: "Streaming subscription",
    account: "Credit Card",
    labels: ["entertainment"],
  },
  {
    id: "5",
    name: "Freelance Project",
    amount: 2000,
    frequency: 4,
    isIncome: true,
    description: "Quarterly freelance income",
    account: "PayPal",
    labels: ["work", "side-hustle"],
  },
];

// State signals
const [transactions, setTransactions] = createSignal<Transaction[]>(sampleTransactions);
const [searchFilter, setSearchFilter] = createSignal("");
const [frequencyView, setFrequencyView] = createSignal<FrequencyView>("monthly");
const [selectedTransactionId, setSelectedTransactionId] = createSignal<string | null>(null);
const [isSidebarOpen, setIsSidebarOpen] = createSignal(false);
const [isMenuOpen, setIsMenuOpen] = createSignal(false);

// Computed values
const filteredTransactions = createMemo(() => {
  const search = searchFilter().toLowerCase();
  return transactions().filter(
    (t) =>
      t.name.toLowerCase().includes(search) ||
      t.description?.toLowerCase().includes(search) ||
      t.labels?.some((label) => label.toLowerCase().includes(search))
  );
});

const normalizeAmount = (amount: number, frequency: number) => {
  const view = frequencyView();
  const divisor = frequencyDivisors[view];
  return (amount * frequency) / divisor;
};

const totalFilteredValue = createMemo(() => {
  return filteredTransactions().reduce((sum, t) => {
    const normalized = normalizeAmount(t.amount, t.frequency);
    return sum + (t.isIncome ? normalized : -normalized);
  }, 0);
});

const selectedTransaction = createMemo(() => {
  const id = selectedTransactionId();
  return id ? transactions().find((t) => t.id === id) : null;
});

// Actions
const addTransaction = (transaction: Omit<Transaction, "id">) => {
  const newTransaction = {
    ...transaction,
    id: Date.now().toString(),
  };
  setTransactions([...transactions(), newTransaction]);
};

const updateTransaction = (id: string, updates: Partial<Transaction>) => {
  setTransactions(
    transactions().map((t) => (t.id === id ? { ...t, ...updates } : t))
  );
};

const deleteTransaction = (id: string) => {
  setTransactions(transactions().filter((t) => t.id !== id));
};

export const appStore = {
  // State
  transactions,
  searchFilter,
  frequencyView,
  selectedTransactionId,
  isSidebarOpen,
  isMenuOpen,

  // Computed
  filteredTransactions,
  totalFilteredValue,
  selectedTransaction,
  normalizeAmount,

  // Actions
  setTransactions,
  setSearchFilter,
  setFrequencyView,
  setSelectedTransactionId,
  setIsSidebarOpen,
  setIsMenuOpen,
  addTransaction,
  updateTransaction,
  deleteTransaction,
};
