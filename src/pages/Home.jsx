import Sidebar from "../components/Sidebar"
import BusinessInfo from "../components/BusinessInfo"
import { invoices } from "../data/invoices"

export default function Home() {

  const recentInvoices = [...invoices]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 5)

  return (
    <div className="flex min-h-screen">
      <Sidebar />

      <div className="flex-1 bg-gray-50 p-6">
        <h2 className="text-2xl font-bold mb-6">Dashboard</h2>

        {/* Recent Invoices */}
        <div className="bg-white rounded-lg shadow p-5">
          <h3 className="text-lg font-semibold mb-4">
            Recent Invoices
          </h3>

          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-gray-500 border-b">
                <th className="py-2">Invoice</th>
                <th>Client</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {recentInvoices.map((inv) => (
                <tr key={inv.id} className="border-b last:border-0">
                  <td className="py-2 font-medium">{inv.id}</td>
                  <td>{inv.client}</td>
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
