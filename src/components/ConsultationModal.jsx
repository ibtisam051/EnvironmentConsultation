import { useState } from "react";

export default function ConsultationModal({ close }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    issue: ""
  });

  const submit = async (e) => {
    e.preventDefault();
    await fetch("http://localhost:5000/consultation", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(form)
    });
    alert("Consultation Request Sent");
    close();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white p-8 w-full max-w-md rounded-lg shadow-2xl">
        <h2 className="text-2xl font-bold mb-6 text-green-700">Book Consultation</h2>
        <form onSubmit={submit}>
          <input
            className="border border-gray-300 w-full mb-4 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            placeholder="Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />
          <input
            type="email"
            className="border border-gray-300 w-full mb-4 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            placeholder="Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
          />
          <input
            type="tel"
            className="border border-gray-300 w-full mb-4 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            placeholder="Phone"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
          />
          <textarea
            className="border border-gray-300 w-full mb-6 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            placeholder="Describe your issue"
            rows="4"
            value={form.issue}
            onChange={(e) => setForm({ ...form, issue: e.target.value })}
            required
          ></textarea>
          <div className="flex justify-end space-x-4">
            <button
              type="button"
              onClick={close}
              className="px-6 py-2 text-gray-600 hover:text-gray-800 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-green-700 hover:bg-green-800 text-white px-6 py-2 rounded-lg transition-colors"
            >
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}