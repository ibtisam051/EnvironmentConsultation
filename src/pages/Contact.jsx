export default function Contact() {
  return (
    <div className="page-section">
      <h1 className="page-title">Contact Us</h1>
      <div className="grid md:grid-cols-2 gap-12">
        <div className="fade-in">
          <h2 className="text-2xl font-semibold mb-6 text-green-700">Get In Touch</h2>
          <div className="space-y-4 mb-8">
            <p><strong>Email:</strong> contact@envirolaw.com</p>
            <p><strong>Phone:</strong> +1 234 567 890</p>
            <p><strong>Address:</strong> Green City Business Center, Suite 500</p>
          </div>
          <img
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab"
            alt="Office building"
            className="w-full rounded-lg shadow-lg"
          />
        </div>
        <div className="slide-up">
          <form className="bg-white p-8 rounded-lg shadow-lg">
            <h3 className="text-xl font-semibold mb-6">Send us a Message</h3>
            <div className="space-y-4">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              />
              <input
                type="email"
                placeholder="Your Email"
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              />
              <textarea
                placeholder="Your Message"
                rows="5"
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              ></textarea>
              <button type="submit" className="btn-primary w-full">Send Message</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}