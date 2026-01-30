'use client';

export default function Home() {
  return (
    <section id="home" className="min-h-screen bg-linear-to-br from-indigo-100 via-purple-50 to-teal-100 flex items-center justify-center px-4">
      <div className="max-w-4xl mx-auto text-center">
        
        <div className="mb-8">
          <h1 className="text-5xl md:text-7xl font-bold text-gray-800 mb-6">
            Hi, I'm{' '}
            <span className="bg-linear-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Sudeep Das
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
            A passionate Frontend Developer creating amazing digital experiences 
            with modern technologies and creative solutions.
          </p>
        </div>

        
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          <span className="px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full text-indigo-700 font-medium shadow-md">
            React
          </span>
          <span className="px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full text-purple-700 font-medium shadow-md">
            Next.js
          </span>
          <span className="px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full text-teal-700 font-medium shadow-md">
            JavaScript
          </span>
          <span className="px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full text-pink-700 font-medium shadow-md">
            Node.js
          </span>
          <span className="px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full text-blue-700 font-medium shadow-md">
            MongoDB
          </span>
        </div>

        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => document.getElementById('about').scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-4 bg-linear-to-r from-indigo-500 to-purple-500 text-white font-semibold rounded-xl hover:from-indigo-600 hover:to-purple-600 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
          >
            Learn More About Me
          </button>
          <button
            onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-4 bg-white/80 backdrop-blur-sm text-indigo-700 font-semibold rounded-xl border border-indigo-200 hover:bg-white hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
          >
            Get In Touch
          </button>
        </div>

      
      </div>
    </section>
  );
}