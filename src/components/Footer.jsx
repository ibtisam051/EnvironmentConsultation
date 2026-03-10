export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white text-center p-8">
      <div className="max-w-4xl mx-auto">
        <p className="text-lg mb-4">© 2026 Environmental Law Consultancy</p>
        <p className="text-sm text-gray-400">
          Committed to sustainable practices and environmental excellence.
        </p>
        <div className="mt-6 flex justify-center space-x-6">
          <a href="#" className="text-gray-400 hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="text-gray-400 hover:text-white transition-colors">Terms of Service</a>
          <a href="#" className="text-gray-400 hover:text-white transition-colors">Contact</a>
        </div>
      </div>
    </footer>
  );
}