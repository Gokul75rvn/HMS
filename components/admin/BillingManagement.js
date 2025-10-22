function BillingManagement() {
  const [bills, setBills] = React.useState([
    { id: 1, patient: 'John Smith', amount: 1250, date: '2025-10-20', status: 'Paid', method: 'Credit Card' },
    { id: 2, patient: 'Mary Johnson', amount: 890, date: '2025-10-21', status: 'Pending', method: 'Insurance' },
    { id: 3, patient: 'Robert Brown', amount: 2100, date: '2025-10-22', status: 'Paid', method: 'Cash' }
  ]);

  const getStatusColor = (status) => {
    switch(status) {
      case 'Paid': return 'bg-green-100 text-green-700';
      case 'Pending': return 'bg-yellow-100 text-yellow-700';
      case 'Overdue': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const totalRevenue = bills.filter(b => b.status === 'Paid').reduce((sum, b) => sum + b.amount, 0);
  const pendingAmount = bills.filter(b => b.status === 'Pending').reduce((sum, b) => sum + b.amount, 0);

  try {
    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold">Billing Management</h2>
          <button className="btn-primary">
            <div className="icon-file-plus text-lg inline mr-2"></div>Create Invoice
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="card">
            <p className="text-sm text-gray-500 mb-1">Total Revenue</p>
            <p className="text-3xl font-bold text-green-600">${totalRevenue.toLocaleString()}</p>
          </div>
          <div className="card">
            <p className="text-sm text-gray-500 mb-1">Pending Payments</p>
            <p className="text-3xl font-bold text-yellow-600">${pendingAmount.toLocaleString()}</p>
          </div>
        </div>

        <div className="card">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4">Patient</th>
                  <th className="text-left py-3 px-4">Amount</th>
                  <th className="text-left py-3 px-4">Date</th>
                  <th className="text-left py-3 px-4">Payment Method</th>
                  <th className="text-left py-3 px-4">Status</th>
                  <th className="text-left py-3 px-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {bills.map(bill => (
                  <tr key={bill.id} className="border-b hover:bg-gray-50">
                    <td className="py-3 px-4 font-medium">{bill.patient}</td>
                    <td className="py-3 px-4">${bill.amount}</td>
                    <td className="py-3 px-4">{bill.date}</td>
                    <td className="py-3 px-4">{bill.method}</td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-1 rounded text-sm ${getStatusColor(bill.status)}`}>{bill.status}</span>
                    </td>
                    <td className="py-3 px-4">
                      <button className="text-blue-600 hover:text-blue-800 mr-2">
                        <div className="icon-eye text-lg"></div>
                      </button>
                      <button className="text-blue-600 hover:text-blue-800">
                        <div className="icon-download text-lg"></div>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  } catch (error) {
    console.error('BillingManagement error:', error);
    return null;
  }
}