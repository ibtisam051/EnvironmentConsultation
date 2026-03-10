import { useState } from "react";
import ConsultationModal from "../components/ConsultationModal";

export default function Home() {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <section className="hero">
        <div className="hero-content fade-in">
          <h1>Environmental Law Consultancy</h1>
          <p>
            Helping organizations comply with environmental regulations and build sustainable business practices.
          </p>
          <button className="cta-btn" onClick={() => setOpen(true)}>Book Consultation</button>
        </div>
        <img
          className="hero-image slide-up"
          src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"
          alt="Environmental landscape"
        />
      </section>

      <section className="page-section">
        <h2 className="page-title">Why Choose Us?</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="service-card fade-in">
            <h3 className="text-xl font-semibold mb-4 text-green-700">Expertise</h3>
            <p>Years of experience in environmental law and regulatory compliance.</p>
          </div>
          <div className="service-card fade-in" style={{ animationDelay: '0.2s' }}>
            <h3 className="text-xl font-semibold mb-4 text-green-700">Sustainability</h3>
            <p>Committed to promoting sustainable practices for a greener future.</p>
          </div>
          <div className="service-card fade-in" style={{ animationDelay: '0.4s' }}>
            <h3 className="text-xl font-semibold mb-4 text-green-700">Results</h3>
            <p>Proven track record of successful compliance and dispute resolution.</p>
          </div>
        </div>
      </section>
      {open && <ConsultationModal close={() => setOpen(false)} />}
    </div>
  );
}