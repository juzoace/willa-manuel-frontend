import { create } from 'zustand';

interface Account {
  id: string;
  name: string;
  balance: number;
}

interface Transaction {
  id: number;
  date: string;
  merchant: string;
  category: string;
  amount: number; 
}

const STORAGE_KEY = 'mini-wallet-data';

interface Store {
  accounts: Account[];
  transactions: Transaction[];
  loadData: () => void;
  addTransaction: (tx: Transaction) => void;
  updateBalances: (fromId: string, toId: string, amount: number) => void;
  revertTransfer: (fromId: string, toId: string, amount: number) => void;
}

export const useStore = create<Store>((set) => ({
  accounts: [],
  transactions: [],

  loadData: async () => {
    // Try to load from localStorage first
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const data = JSON.parse(saved);
      set({ accounts: data.accounts || [], transactions: data.transactions || [] });
      return;
    }

    // Otherwise load from JSON files
    try {
      const [accountsRes, transactionsRes] = await Promise.all([
        import('./data/accounts.json'),
        import('./data/transactions.json'),
      ]);

      const accounts = accountsRes.default || [];
      const transactions = transactionsRes.default || [];

      set({ accounts, transactions });

      // Save initial data
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ accounts, transactions }));
    } catch (err) {
      console.error('Failed to load initial data', err);
      set({ accounts: [], transactions: [] });
    }
  },

  addTransaction: (tx: Transaction) => set((state) => {
    const newTransactions = [...state.transactions, tx];
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      accounts: state.accounts,
      transactions: newTransactions,
    }));
    return { transactions: newTransactions };
  }),

  updateBalances: (fromId: string, toId: string, amount: number) => set((state) => {
    const newAccounts = state.accounts.map((acc) =>
      acc.id === fromId ? { ...acc, balance: acc.balance - amount } :
      acc.id === toId ? { ...acc, balance: acc.balance + amount } :
      acc
    );
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      accounts: newAccounts,
      transactions: state.transactions,
    }));
    return { accounts: newAccounts };
  }),

  revertTransfer: (fromId: string, toId: string, amount: number) => set((state) => {
    const newAccounts = state.accounts.map((acc) =>
      acc.id === fromId ? { ...acc, balance: acc.balance + amount } :
      acc.id === toId ? { ...acc, balance: acc.balance - amount } :
      acc
    );
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      accounts: newAccounts,
      transactions: state.transactions,
    }));
    return { accounts: newAccounts };
  }),
}));