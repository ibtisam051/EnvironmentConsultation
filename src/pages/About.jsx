export default function About() {
  return (
    <div className="page-section">
      <h1 className="page-title">About Our Firm</h1>
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div className="fade-in">
          <p className="text-lg mb-6">
            Our consultancy specializes in environmental law and regulatory compliance. We work with industries, startups, and government bodies to ensure sustainable and legally compliant environmental practices.
          </p>
          <p className="text-lg mb-6">
            With over 15 years of combined experience, our team of expert attorneys and consultants provides comprehensive solutions for environmental challenges facing businesses today.
          </p>
          <p className="text-lg">
            We believe in proactive environmental stewardship that not only meets legal requirements but also drives innovation and long-term business success.
          </p>
        </div>
        <div className="slide-up">
          <img
            src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d"
            alt="Our team"
            className="w-full rounded-lg shadow-lg"
          />
        </div>
      </div>
    </div>
  );
}