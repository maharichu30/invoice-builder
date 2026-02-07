export default function Dashboard() {
  return (
    <div className="flex-1 bg-gray-50 p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Dashboard</h2>
        <button className="bg-indigo-600 text-white px-4 py-2 rounded">
          + Add Invoice
        </button>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {/* Total */}
        <div className="card">
          <p className="text-gray-500 text-sm">Total Invoice Amount</p>
          <h3 className="text-2xl font-bold mt-1">₹25,000</h3>
        </div>

        {/* Paid */}
        <div className="card">
          <p className="text-gray-500 text-sm">Paid Amount</p>
          <h3 className="text-2xl font-bold mt-1 text-green-600">₹18,000</h3>
        </div>

        {/* Unpaid */}
        <div className="card">
          <p className="text-gray-500 text-sm">Unpaid Amount</p>
          <h3 className="text-2xl font-bold mt-1 text-red-500">₹7,000</h3>
        </div>
      </div>

      {/* Search */}
      <input
        type="text"
        placeholder="Search by client name or mobile"
        className="w-full border rounded p-3 mb-6"
      />

      {/* Invoice List */}
      <div className="bg-white rounded shadow p-5">
        <h3 className="font-semibold mb-2">Invoices</h3>
        <p className="text-gray-500">No invoices found</p>
      </div>
    </div>
  );
}
