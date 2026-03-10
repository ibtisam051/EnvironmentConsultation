export default function Testimonials() {
  const testimonials = [
    {
      name: "John Smith",
      company: "GreenTech Industries",
      text: "EnviroLaw helped us navigate complex environmental regulations and achieve full compliance. Their expertise is unmatched.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d"
    },
    {
      name: "Sarah Johnson",
      company: "EcoBuild Corp",
      text: "The team's guidance on our environmental impact assessment was invaluable. We couldn't have done it without them.",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786"
    },
    {
      name: "Michael Chen",
      company: "Sustainable Solutions Ltd",
      text: "Their proactive approach to environmental law has helped us avoid costly penalties and build a stronger, greener business.",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e"
    }
  ];

  return (
    <div className="page-section">
      <h1 className="page-title">What Our Clients Say</h1>
      <div className="grid md:grid-cols-3 gap-8">
        {testimonials.map((testimonial, index) => (
          <div key={index} className="service-card fade-in" style={{ animationDelay: `${index * 0.2}s` }}>
            <img src={testimonial.image} alt={testimonial.name} className="w-20 h-20 rounded-full mx-auto mb-4 object-cover" />
            <p className="text-gray-600 italic mb-4">"{testimonial.text}"</p>
            <h3 className="font-semibold text-green-700">{testimonial.name}</h3>
            <p className="text-sm text-gray-500">{testimonial.company}</p>
          </div>
        ))}
      </div>
    </div>
  );
}