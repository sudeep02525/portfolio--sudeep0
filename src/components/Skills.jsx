'use client';

export default function Skills() {
  return (
    <section id="skills" className="py-20 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
       
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            My{' '}
            <span className="bg-linear-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Skills
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Technologies I work with to create amazing web experiences
          </p>
        </div>

        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        
          <div className="bg-white rounded-xl shadow-lg p-6 text-center border border-gray-100 hover:shadow-xl transition-all">
            <div className="text-4xl mb-4">⚛️</div>
            <h3 className="font-bold text-gray-800 mb-2">React</h3>
            <p className="text-gray-600 text-sm">Component-based UI</p>
          </div>

         
          <div className="bg-white rounded-xl shadow-lg p-6 text-center border border-gray-100 hover:shadow-xl transition-all">
            <div className="text-4xl mb-4">🔷</div>
            <h3 className="font-bold text-gray-800 mb-2">Next.js</h3>
            <p className="text-gray-600 text-sm">Full-stack framework</p>
          </div>

          
          <div className="bg-white rounded-xl shadow-lg p-6 text-center border border-gray-100 hover:shadow-xl transition-all">
            <div className="text-4xl mb-4">🟨</div>
            <h3 className="font-bold text-gray-800 mb-2">JavaScript</h3>
            <p className="text-gray-600 text-sm">Programming language</p>
          </div>

    
          <div className="bg-white rounded-xl shadow-lg p-6 text-center border border-gray-100 hover:shadow-xl transition-all">
            <div className="text-4xl mb-4">💨</div>
            <h3 className="font-bold text-gray-800 mb-2">Tailwind CSS</h3>
            <p className="text-gray-600 text-sm">Utility-first CSS</p>
          </div>

          
          <div className="bg-white rounded-xl shadow-lg p-6 text-center border border-gray-100 hover:shadow-xl transition-all">
            <div className="text-4xl mb-4">🌐</div>
            <h3 className="font-bold text-gray-800 mb-2">HTML5</h3>
            <p className="text-gray-600 text-sm">Markup language</p>
          </div>

       
          <div className="bg-white rounded-xl shadow-lg p-6 text-center border border-gray-100 hover:shadow-xl transition-all">
            <div className="text-4xl mb-4">🎨</div>
            <h3 className="font-bold text-gray-800 mb-2">CSS3</h3>
            <p className="text-gray-600 text-sm">Styling & animations</p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 text-center border border-gray-100 hover:shadow-xl transition-all">
            <div className="text-4xl mb-4">🚀</div>
            <h3 className="font-bold text-gray-800 mb-2">Express</h3>
            <p className="text-gray-600 text-sm">Backend framework</p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 text-center border border-gray-100 hover:shadow-xl transition-all">
            <div className="text-4xl mb-4">🎯</div>
            <h3 className="font-bold text-gray-800 mb-2">Figma</h3>
            <p className="text-gray-600 text-sm">UI/UX design</p>
          </div>
        </div>
      </div>
    </section>
  );
}