import Sidebar from "../components/Sidebar"
import BusinessInfo from "../components/BusinessInfo"
import { invoices } from "../data/invoices"

export default function Invoices() {
  return (
    <div className="flex min-h-screen">
      <Sidebar />

      <div className="flex-1 bg-gray-50 p-6">
        <h2 className="text-2xl font-bold mb-6">Invoices</h2>

        <div className="bg-white rounded-lg shadow p-5">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-gray-500 border-b">
                <th className="py-2">Invoice No</th>
                <th>Client</th>
                <th>Date</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {invoices.map((inv) => (
                <tr key={inv.id} className="border-b last:border-0">
                  <td className="py-2 font-medium">{inv.id}</td>
                  <td>{inv.client}</td>
                  <td>{inv.date}</td>
                  <td>₹ {inv.amount}</td>
                  <td>
                    <span
                      className={`px-2 py-1 rounded text-xs font-semibold
                        ${
                          inv.status === "Paid"
                            ? "bg-green-100 text-green-700"
                            : "bg-yellow-100 text-yellow-700"
                        }`}
                    >
                      {inv.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <BusinessInfo />
    </div>
  )
}
