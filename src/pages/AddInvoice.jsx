import Sidebar from "../components/Sidebar"
import BusinessInfo from "../components/BusinessInfo"

export default function AddInvoice() {
  return (
    <div className="flex min-h-screen">
      <Sidebar />

      <div className="flex-1 bg-gray-50 p-6">
        <h2 className="text-2xl font-bold mb-6">Add New Invoice</h2>

        <div className="bg-white rounded-lg shadow p-6 max-w-3xl">
          
          {/* Client Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <input
              type="text"
              placeholder="Client Name"
              className="border p-3 rounded"
            />

            <input
              type="text"
              placeholder="Mobile Number"
              className="border p-3 rounded"
            />
          </div>

          {/* Invoice Meta */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <input
              type="date"
              className="border p-3 rounded"
            />

            <select className="border p-3 rounded">
              <option>Status</option>
              <option>Paid</option>
              <option>Pending</option>
            </select>
          </div>

          {/* Invoice Item */}
          <div className="grid grid-cols-4 gap-4 mb-6">
            <input
              type="text"
              placeholder="Product"
              className="border p-3 rounded col-span-2"
            />
            <input
              type="number"
              placeholder="Qty"
              className="border p-3 rounded"
            />
            <input
              type="number"
              placeholder="Price"
              className="border p-3 rounded"
            />
          </div>

          {/* Total */}
          <div className="mb-6">
            <p className="text-right text-lg font-semibold">
              Total: ₹ 0
            </p>
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-3">
            <button className="px-5 py-2 border rounded">
              Cancel
            </button>
            <button className="px-5 py-2 bg-indigo-600 text-white rounded">
              Save Invoice
            </button>
          </div>

        </div>
      </div>

      <BusinessInfo />
    </div>
  )
}
