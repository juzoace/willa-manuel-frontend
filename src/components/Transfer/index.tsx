

import { useState } from 'react';
import { useStore } from '../../store';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Loader2, CheckCircle, AlertCircle } from 'lucide-react'; // Optional icons (install lucide-react if you want)

const Transfer = () => {
    const { accounts, updateBalances, revertTransfer, addTransaction } = useStore();
    const [from, setFrom] = useState('main');
    const [to, setTo] = useState('savings');
    const [amount, setAmount] = useState('');
    const [error, setError] = useState('');
    const [isProcessing, setIsProcessing] = useState(false);
    const [success, setSuccess] = useState(false);
    const navigate = useNavigate();

    // Prevent same account transfer
    const isSameAccount = from === to;
    const fromAccount = accounts.find(acc => acc.id === from);
    const toAccount = accounts.find(acc => acc.id === to);

    const validateAmount = (val: string): string | null => {
        if (!val) return null;
        const num = parseFloat(val);
        if (isNaN(num) || num <= 0) return 'Amount must be positive';
        if (!/^\d+(\.\d{1,2})?$/.test(val)) return 'Max 2 decimal places';
        if (fromAccount && num > fromAccount.balance) return 'Insufficient balance';
        return null;
    };

    const liveError = validateAmount(amount) || (isSameAccount ? 'Cannot transfer to the same account' : null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        const validationError = validateAmount(amount) || (isSameAccount ? 'Same account' : null);
        if (validationError) {
            setError(validationError);
            return;
        }

        setError('');
        setIsProcessing(true);

        const numAmount = parseFloat(amount);

        // Optimistic updates
        updateBalances(from, to, numAmount);
        const newTx = {
            id: Date.now(),
            date: new Date().toISOString().split('T')[0],
            merchant: `Transfer → ${toAccount?.name || to}`,
            category: 'Transfer',
            amount: -numAmount,
        };
        addTransaction(newTx);

        try {
            // Simulate API call
            await new Promise((resolve, reject) =>
                setTimeout(() => (Math.random() > 0.2 ? resolve(true) : reject()), 1200)
            );

            setSuccess(true);
            setTimeout(() => navigate('/'), 1500); // Celebrate then redirect
        } catch {
            revertTransfer(from, to, numAmount);
            setError('Transfer failed – changes reverted');
        } finally {
            setIsProcessing(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 py-8 px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
                

                {/* Header */}
                <div className="text-center mb-12">

                    <p className="text-xl text-gray-600">Transfer between your accounts instantly</p>
                </div>

                {/* Main Form Card */}
                <div className="bg-white/70 backdrop-blur-lg rounded-3xl shadow-2xl border border-white/50 p-8 sm:p-12">
                    <form onSubmit={handleSubmit} className="space-y-8">
                        {/* From Account */}
                        {/* From Account */}
                        <div>
                            <label className="block text-lg font-semibold text-gray-800 mb-3">
                                From Account
                            </label>
                            <div className="relative">
                                <select
                                    value={from}
                                    onChange={(e) => setFrom(e.target.value)}
                                    disabled={isProcessing}
                                    className="w-full appearance-none bg-white/70 hover:bg-white backdrop-blur-sm border-2 border-gray-200 rounded-2xl px-6 py-6 pr-12 text-lg font-medium text-gray-900 shadow-inner transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-blue-500/40 focus:border-blue-500 cursor-pointer"
                                >
                                    {accounts.map((acc) => (
                                        <option
                                            key={acc.id}
                                            value={acc.id}
                                            className="py-4 px-6 text-lg font-medium bg-white text-gray-900 hover:bg-blue-50 checked:bg-blue-100"
                                        >
                                            {acc.name} — ${acc.balance.toFixed(2)}
                                        </option>
                                    ))}
                                </select>

                                {/* Custom Dropdown Arrow */}
                                <div className="absolute inset-y-0 right-0 flex items-center pr-5 pointer-events-none">
                                    <svg className="w-7 h-7 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                    </svg>
                                </div>
                            </div>

                            {fromAccount && (
                                <p className="mt-4 text-base text-gray-700 font-medium">
                                    Available balance:{' '}
                                    <span className="text-xl font-bold text-green-600">
                                        ${fromAccount.balance.toFixed(2)}
                                    </span>
                                </p>
                            )}
                        </div>

                        {/* To Account */}
                        <div>
                            <label className="block text-lg font-semibold text-gray-800 mb-3">
                                To Account
                            </label>
                            <div className="relative">
                                <select
                                    value={to}
                                    onChange={(e) => setTo(e.target.value)}
                                    disabled={isProcessing}
                                    className="w-full appearance-none bg-white/70 hover:bg-white backdrop-blur-sm border-2 border-gray-200 rounded-2xl px-6 py-6 pr-12 text-lg font-medium text-gray-900 shadow-inner transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-purple-500/40 focus:border-purple-500 cursor-pointer"
                                >
                                    {accounts.map((acc) => (
                                        <option
                                            key={acc.id}
                                            value={acc.id}
                                            className="py-4 px-6 text-lg font-medium bg-white text-gray-900 hover:bg-purple-50 checked:bg-purple-100"
                                        >
                                            {acc.name} — ${acc.balance.toFixed(2)}
                                        </option>
                                    ))}
                                </select>

                                {/* Custom Dropdown Arrow */}
                                <div className="absolute inset-y-0 right-0 flex items-center pr-5 pointer-events-none">
                                    <svg className="w-7 h-7 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                    </svg>
                                </div>
                            </div>

                            {toAccount && (
                                <p className="mt-4 text-base text-gray-700 font-medium">
                                    Current balance:{' '}
                                    <span className="text-xl font-bold text-purple-600">
                                        ${toAccount.balance.toFixed(2)}
                                    </span>
                                </p>
                            )}
                        </div>
                        {/* Amount */}
                        <div>
                            <label className="block text-lg font-semibold text-gray-800 mb-3">
                                Amount
                            </label>
                            <div className="relative">
                                <span className="absolute left-5 top-1/2 -translate-y-1/2 text-2xl font-bold text-gray-500">$</span>
                                <input
                                    type="text"
                                    value={amount}
                                    onChange={(e) => setAmount(e.target.value)}
                                    disabled={isProcessing}
                                    placeholder="0.00"
                                    className={`w-full pl-12 pr-5 py-5 text-2xl font-bold text-center border-2 rounded-2xl transition-all bg-white/70 hover:bg-white shadow-inner text-gray-900 placeholder-gray-500
                    ${liveError ? 'border-red-400 focus:border-red-500 focus:ring-4 focus:ring-red-500/30' :
                                            'border-gray-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/30'}`}
                                    aria-invalid={!!liveError}
                                />
                            </div>
                            {liveError && (
                                <p className="mt-3 text-red-600 flex items-center gap-2 font-medium">
                                    <AlertCircle className="w-5 h-5" />
                                    {liveError}
                                </p>
                            )}
                        </div>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={isProcessing || !amount || !!liveError || isSameAccount}
                            className={`w-full py-6 text-xl font-bold rounded-2xl shadow-xl transition-all duration-300 flex items-center justify-center gap-3
                ${isProcessing || !amount || !!liveError || isSameAccount
                                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                                    : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white transform hover:-translate-y-1 hover:shadow-2xl focus:outline-none focus:ring-4 focus:ring-purple-500/50'
                                }`}
                        >
                            {isProcessing ? (
                                <>
                                    <Loader2 className="w-6 h-6 animate-spin" />
                                    Processing Transfer...
                                </>
                            ) : success ? (
                                <>
                                    <CheckCircle className="w-6 h-6" />
                                    Transfer Successful!
                                </>
                            ) : (
                                'Complete Transfer'
                            )}
                        </button>

                        {/* Error Message */}
                        {error && !liveError && (
                            <div className="p-5 bg-red-50 border border-red-200 rounded-2xl flex items-center gap-3 text-red-700">
                                <AlertCircle className="w-6 h-6 flex-shrink-0" />
                                <p className="font-medium">{error}</p>
                            </div>
                        )}

                        {/* Success Message (shown briefly before redirect) */}
                        {success && (
                            <div className="p-5 bg-green-50 border border-green-200 rounded-2xl flex items-center gap-3 text-green-700 animate-pulse">
                                <CheckCircle className="w-6 h-6 flex-shrink-0" />
                                <p className="font-medium">Transfer completed successfully! Redirecting...</p>
                            </div>
                        )}
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Transfer;