export default function Services() {
  const services = [
    {
      title: "Environmental Compliance Consulting",
      description: "Ensure your operations meet all local, state, and federal environmental regulations.",
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64"
    },
    {
      title: "Pollution Regulation Legal Advice",
      description: "Navigate complex pollution control laws and obtain necessary permits.",
      image: "https://images.unsplash.com/photo-1569163139394-de4e4f43e4e3"
    },
    {
      title: "Environmental Impact Assessment Guidance",
      description: "Conduct thorough EIAs to assess and mitigate environmental impacts.",
      image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e"
    },
    {
      title: "Corporate Sustainability Legal Strategy",
      description: "Develop comprehensive sustainability strategies aligned with legal requirements.",
      image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09"
    },
    {
      title: "Environmental Dispute Resolution",
      description: "Resolve environmental disputes through negotiation, mediation, or litigation.",
      image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f"
    }
  ];

  return (
    <div className="page-section">
      <h1 className="page-title">Our Services</h1>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service, index) => (
          <div key={index} className="service-card fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
            <img src={service.image} alt={service.title} className="w-full h-48 object-cover rounded-t-lg mb-4" />
            <h3 className="text-xl font-semibold mb-3 text-green-700">{service.title}</h3>
            <p className="text-gray-600">{service.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}