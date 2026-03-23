/**
 * Senior Architect Note: 
 * Centralizing formatting logic ensures that "10000" always looks like "10,000.00" 
 * throughout the app. This consistency is vital for financial reporting.
 */

// 1. Currency Formatter (INR)
export const formatCurrency = (value: number): string => {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    }).format(value);
};

// 2. Percentage Formatter
export const formatPercent = (value: number): string => {
    return `${value.toFixed(2)}%`;
};

// 3. P&L Color Logic (For Tailwind)
// Returns specific CSS classes based on profit/loss
export const getPlClass = (value: number): string => {
    if (value > 0) return 'text-emerald-400 font-semibold';
    if (value < 0) return 'text-rose-400 font-semibold';
    return 'text-slate-400';
};

// 4. Date Formatter (Matches Japan/India requirements from your Excel)
export const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    // Returns YYYY-MM-DD (Professional standard)
    return date.toISOString().split('T')[0];
};

// 5. Clean Number (Removes scientific notation if any)
export const formatNumber = (value: number): string => {
    return value.toLocaleString('en-IN');
};