import { BrowserRouter, Routes, Route } from "react-router-dom"
import Home from "./pages/Home"
import Invoices from "./pages/Invoices"

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/invoices" element={<Invoices />} />
      </Routes>
    </BrowserRouter>
  )
}
