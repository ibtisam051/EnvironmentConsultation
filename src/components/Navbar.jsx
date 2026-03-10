import { Link } from "react-router-dom";
import { useState } from "react";
import ConsultationModal from "./ConsultationModal";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="bg-green-900 text-white p-5 flex justify-between items-center shadow-lg">
      <h1 className="text-2xl font-bold hover:text-green-300 transition-colors">
        EnviroLaw
      </h1>
      <nav className="flex items-center space-x-6">
        <Link to="/" className="hover:text-green-300 transition-colors">Home</Link>
        <Link to="/services" className="hover:text-green-300 transition-colors">Services</Link>
        <Link to="/about" className="hover:text-green-300 transition-colors">About</Link>
        <Link to="/testimonials" className="hover:text-green-300 transition-colors">Testimonials</Link>
        <Link to="/contact" className="hover:text-green-300 transition-colors">Contact</Link>
        <button
          className="bg-yellow-500 hover:bg-yellow-600 px-4 py-2 rounded-lg transition-all duration-300 hover:scale-105 shadow-md"
          onClick={() => setOpen(true)}
        >
          Book Consultation
        </button>
      </nav>
      {open && <ConsultationModal close={() => setOpen(false)} />}
    </header>
  );
}