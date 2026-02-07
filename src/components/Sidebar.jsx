import { Link } from "react-router-dom"

export default function Sidebar() {
  return (
    <div className="w-64 min-h-screen bg-white border-r px-5 py-6">
      <h1 className="text-xl font-bold text-indigo-600 mb-10">
        Invoice Builder
      </h1>

      <ul className="space-y-2 text-gray-700 text-sm">
        <li>
          <Link
            to="/"
            className="block px-3 py-2 rounded hover:bg-gray-100 hover:text-indigo-600"
          >
            Dashboard
          </Link>
        </li>

        <li>
          <Link
            to="/invoices"
            className="block px-3 py-2 rounded hover:bg-gray-100 hover:text-indigo-600"
          >
            Invoices
          </Link>
        </li>

        <li className="px-3 py-2 rounded cursor-pointer">
          Clients
        </li>

        <li className="px-3 py-2 rounded cursor-pointer">
          Products
        </li>
      </ul>
    </div>
  )
}
