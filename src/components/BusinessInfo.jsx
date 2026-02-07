import QuickAddClient from "./QuickAddClient"

export default function BusinessInfo() {
  return (
    <div className="w-80 min-h-screen bg-white border-l p-5">
      <h3 className="text-lg font-bold mb-4">Business Info</h3>

      <input type="text" placeholder="Company Name" className="input" />

      <textarea
        placeholder="Address"
        className="input"
        rows="2"
      />

      <input type="email" placeholder="Email" className="input" />

      <input type="text" placeholder="Phone" className="input" />

      <button className="btn-primary mb-2">Save</button>
      <button className="btn-danger">Clear</button>

      <QuickAddClient />
    </div>
  )
}
