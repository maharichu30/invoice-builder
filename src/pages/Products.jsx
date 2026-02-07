import Sidebar from "../components/Sidebar"
import BusinessInfo from "../components/BusinessInfo"

export default function Products() {
  return (
    <div className="flex min-h-screen">
      <Sidebar />

      <div className="flex-1 bg-gray-50 p-6">
        <h2 className="text-2xl font-bold mb-4">Products</h2>
        <p className="text-gray-500">
          Product list and usage count
        </p>
      </div>

      <BusinessInfo />
    </div>
  )
}
