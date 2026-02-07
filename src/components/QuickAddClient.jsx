export default function QuickAddClient() {
  return (
    <div className="mt-8">
      <h3 className="text-lg font-bold mb-4">Quick Add Client</h3>

      <input
        type="text"
        placeholder="Client Name"
        className="w-full border rounded p-2 mb-3"
      />

      <input
        type="text"
        placeholder="Phone"
        className="w-full border rounded p-2 mb-3"
      />

      <textarea
        placeholder="Address"
        className="w-full border rounded p-2 mb-4"
        rows="2"
      />

      <button className="w-full bg-indigo-600 text-white py-2 rounded">
        Add Client
      </button>
    </div>
  )
}
