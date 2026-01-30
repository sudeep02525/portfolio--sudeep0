export default function Contact() {
  return (
    <section id="contact" className="min-h-screen bg-linear-to-br from-indigo-100 via-purple-50 to-teal-100 py-8 px-4">
      <div className="max-w-2xl mx-auto">
    
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold bg-linear-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-3">
            Contact Me
          </h1>
          <p className="text-gray-700 text-lg">
            Let's connect and create something amazing together
          </p>
        </div>

        
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/50 p-8">
          <form className="space-y-6">
            <div>
              <label className="block text-gray-800 font-semibold mb-3">
                Your Name
              </label>
              <input
                type="text"
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 transition-all bg-gray-50/50"
                placeholder="Enter your full name"
              />
            </div>

            <div>
              <label className="block text-gray-800 font-semibold mb-3">
                Email Address
              </label>
              <input
                type="email"
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 transition-all bg-gray-50/50"
                placeholder="your.email@example.com"
              />
            </div>

            <div>
              <label className="block text-gray-800 font-semibold mb-3">
                Message
              </label>
              <textarea
                rows="6"
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 transition-all resize-none bg-gray-50/50"
                placeholder="Tell me about your project or how I can help you..."
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-linear-to-r from-indigo-500 via-purple-500 to-pink-500 text-white py-4 px-6 rounded-xl hover:from-indigo-600 hover:via-purple-600 hover:to-pink-600 transition-all duration-300 font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              Send Message
            </button>
          </form>
        </div>

        
        <div className="mt-10">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
            Get In Touch
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-linear-to-br from-blue-50 to-indigo-100 rounded-xl shadow-lg border border-blue-200/50 p-6 text-center hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
              <div className="text-4xl mb-3">📧</div>
              <h3 className="font-semibold text-indigo-800 mb-2">Email</h3>
              <p className="text-indigo-600">sudeepdas2525@zohomail.in</p>
            </div>
            
            <div className="bg-linear-to-br from-emerald-50 to-teal-100 rounded-xl shadow-lg border border-emerald-200/50 p-6 text-center hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
              <div className="text-4xl mb-3">📱</div>
              <h3 className="font-semibold text-emerald-800 mb-2">Phone</h3>
              <p className="text-emerald-600">+91 7208138728</p>
            </div>
            
            <div className="bg-linear-to-br from-purple-50 to-pink-100 rounded-xl shadow-lg border border-purple-200/50 p-6 text-center hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
              <div className="text-4xl mb-3">📍</div>
              <h3 className="font-semibold text-purple-800 mb-2">Location</h3>
              <p className="text-purple-600">Kurla, Mumbai</p>
            </div>
          </div>
        </div>

    
        <div className="mt-8 text-center">
          <div className="inline-flex items-center space-x-2 text-gray-600">
          </div>
        </div>
      </div>
    </section>
  );
}