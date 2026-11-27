export const formatCurrency = (amount) => {
  const num = Number(amount) || 0;
  
  // Format in Indian currency format (e.g. ₹15,000.00)
  const formatted = Math.abs(num).toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });

  if (num < 0) {
    return `-₹${formatted}`;
  }
  return `₹${formatted}`;
};

export const formatDate = (dateString) => {
  if (!dateString) return '';
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return dateString;
  return date.toLocaleDateString('en-IN', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });
};

export const exportToCSV = (expenses) => {
  if (!expenses || expenses.length === 0) return;
  
  const headers = ['ID', 'Date', 'Type', 'Category', 'Title', 'Amount (INR)', 'Payment Method', 'Notes'];
  const rows = expenses.map(exp => [
    `"${exp.id}"`,
    `"${exp.date}"`,
    `"${exp.type.toUpperCase()}"`,
    `"${exp.category}"`,
    `"${(exp.title || '').replace(/"/g, '""')}"`,
    exp.amount,
    `"${exp.paymentMethod || 'N/A'}"`,
    `"${(exp.notes || '').replace(/"/g, '""')}"`
  ]);

  const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
  const encodedUri = encodeURI(csvContent);
  const link = document.createElement('a');
  link.setAttribute('href', encodedUri);
  link.setAttribute('download', `Expense_Tracker_Report_${new Date().toISOString().split('T')[0]}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
