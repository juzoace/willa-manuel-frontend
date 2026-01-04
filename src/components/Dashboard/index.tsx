import { useEffect, useState } from 'react';
import { useStore } from '../../store';
import { format } from 'date-fns';
import { Link } from 'react-router-dom';

const Dashboard = () => {
    const { accounts, transactions, loadData } = useStore();
    const [filteredTx, setFilteredTx] = useState(transactions);
    const [categoryFilter, setCategoryFilter] = useState('');
    const [dateFrom, setDateFrom] = useState('');
    const [dateTo, setDateTo] = useState('');
    const [search, setSearch] = useState('');

    useEffect(() => { loadData(); }, [loadData]);

    useEffect(() => {
        let filtered = transactions || [];
        if (categoryFilter) filtered = filtered.filter((tx) => tx.category === categoryFilter);
        if (dateFrom) filtered = filtered.filter((tx) => tx.date >= dateFrom);
        if (dateTo) filtered = filtered.filter((tx) => tx.date <= dateTo);
        if (search) filtered = filtered.filter((tx) => tx.merchant.toLowerCase().includes(search.toLowerCase()));
        setFilteredTx(filtered);
    }, [categoryFilter, dateFrom, dateTo, search, transactions]);

    const categories = [...new Set((transactions || []).map((tx) => tx.category))];

    // Start running balance from main account (or first account)
    const mainAccountBalance = accounts.find(acc => acc.id === 'main')?.balance || accounts[0]?.balance || 0;
    let runningBalance = mainAccountBalance;

    return (
        <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                {/* <h1 className="text-3xl font-bold text-gray-900 mb-8">Mini Wallet Dashboard</h1> */}

                {/* Accounts Section */}
                <section className="mb-10">
                    <h2 className="text-2xl font-semibold text-gray-800 mb-4">Accounts</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {accounts.map((acc) => (
                            <div key={acc.id} className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
                                <p className="text-lg font-medium text-gray-700">{acc.name}</p>
                                <p className="text-2xl font-bold text-gray-900 mt-2">
                                    ${acc.balance.toFixed(2)}
                                </p>
                            </div>
                        ))}
                        <Link
                            to="/transfer"
                            className="bg-teal-600 hover:bg-teal-700 text-white font-medium rounded-lg shadow-md p-6 flex items-center justify-center transition duration-200"
                        >
                            <span className="text-lg">Move Money →</span>
                        </Link>
                    </div>
                </section>

                {/* Filters */}
                {/* Filters & Search */}
                <section className="mb-12">
                   

                    <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-white/50 max-w-7xl mx-auto">
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

                            {/* Category Filter */}
                            <div>
                                <label htmlFor="category" className="block text-sm font-semibold text-gray-700 mb-2">
                                    Category
                                </label>
                                <select
                                    id="category"
                                    value={categoryFilter}
                                    onChange={(e) => setCategoryFilter(e.target.value)}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all duration-200 bg-white hover:border-gray-400 text-gray-900 font-medium"
                                    aria-label="Filter by category"
                                >
                                    <option className="text-red-400 font-medium" value="">
                                        All Categories
                                    </option>
                                    {categories.map((cat) => (
                                        <option key={cat} value={cat}>
                                            {cat}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {/* From Date */}
                            <div>
                                <label htmlFor="dateFrom" className="block text-sm font-semibold text-gray-700 mb-2">
                                    From Date
                                </label>
                                <input
                                    id="dateFrom"
                                    type="date"
                                    value={dateFrom}
                                    onChange={(e) => setDateFrom(e.target.value)}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all duration-200 bg-white hover:border-gray-400"
                                    aria-label="From date"
                                />
                            </div>

                            {/* To Date */}
                            <div>
                                <label htmlFor="dateTo" className="block text-sm font-semibold text-gray-700 mb-2">
                                    To Date
                                </label>
                                <input
                                    id="dateTo"
                                    type="date"
                                    value={dateTo}
                                    onChange={(e) => setDateTo(e.target.value)}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all duration-200 bg-white hover:border-gray-400"
                                    aria-label="To date"
                                />
                            </div>

                            {/* Search Merchant */}
                            <div>
                                <label htmlFor="search" className="block text-sm font-semibold text-gray-700 mb-2">
                                    Search Merchant
                                </label>
                                <input
                                    id="search"
                                    type="text"
                                    placeholder="e.g. Coffee Shop, Amazon..."
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all duration-200 bg-white hover:border-gray-400 placeholder-gray-500"
                                    aria-label="Search by merchant"
                                />
                            </div>

                        </div>

                        {/* Optional: Clear Filters Button (Bonus UX) */}
                        {(categoryFilter || dateFrom || dateTo || search) && (
                            <div className="mt-8 text-center">
                                <button
                                    onClick={() => {
                                        setCategoryFilter('');
                                        setDateFrom('');
                                        setDateTo('');
                                        setSearch('');
                                    }}
                                    className="text-sm font-medium text-teal-600 hover:text-teal-700 underline transition-colors"
                                >
                                    Clear all filters
                                </button>
                            </div>
                        )}
                    </div>
                </section>
                {/* Transactions Table - Responsive */}
                <section>
                    <h2 className="text-2xl font-semibold text-gray-800 mb-4">Transactions</h2>

                    {/* Desktop Table */}
                    <div className="hidden md:block bg-white rounded-lg shadow overflow-hidden">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-100">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Merchant</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
                                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Balance</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {filteredTx.slice().reverse().map((tx) => {
                                    runningBalance += tx.amount;
                                    return (
                                        <tr key={tx.id} className="hover:bg-gray-50 transition">
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                                {format(new Date(tx.date), 'MMM dd, yyyy')}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{tx.merchant}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{tx.category}</td>
                                            <td className={`px-6 py-4 whitespace-nowrap text-sm font-medium text-right ${tx.amount > 0 ? 'text-green-600' : 'text-red-600'
                                                }`}>
                                                {tx.amount > 0 ? '+' : '-'}${Math.abs(tx.amount).toFixed(2)}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 text-right">
                                                ${runningBalance.toFixed(2)}
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>

                    {/* Mobile Card View */}
                    <div className="md:hidden space-y-4">
                        {filteredTx.slice().reverse().map((tx) => {
                            runningBalance += tx.amount;
                            return (
                                <div key={tx.id} className="bg-white rounded-lg shadow p-5 border border-gray-200">
                                    <div className="flex justify-between items-start mb-3">
                                        <div>
                                            <p className="font-semibold text-gray-900">{tx.merchant}</p>
                                            <p className="text-sm text-gray-500">{tx.category}</p>
                                        </div>
                                        <div className="text-right">
                                            <p className={`font-bold text-lg ${tx.amount > 0 ? 'text-green-600' : 'text-red-600'
                                                }`}>
                                                {tx.amount > 0 ? '+' : '-'}${Math.abs(tx.amount).toFixed(2)}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex justify-between text-sm text-gray-600">
                                        <span>{format(new Date(tx.date), 'MMM dd, yyyy')}</span>
                                        <span className="font-medium">Balance: ${runningBalance.toFixed(2)}</span>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {filteredTx.length === 0 && (
                        <p className="text-center text-gray-500 py-8">No transactions found.</p>
                    )}
                </section>
            </div>
        </div>
    );
};

export default Dashboard;