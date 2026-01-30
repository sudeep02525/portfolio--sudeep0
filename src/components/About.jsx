'use client';

export default function About() {
  return (
    <section id="about" className="py-20 px-4 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            About{' '}
            <span className="bg-linear-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Me
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Passionate developer with a love for creating beautiful and functional web applications
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
   
          <div className="space-y-6">
            <div className="bg-linear-to-br from-indigo-50 to-purple-50 rounded-2xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-gray-800 mb-4">My Story</h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                I'm Sudeep Das, a passionate frontend developer currently pursuing BVoc in AI and ML 
                from Nexcore Alliance. I love creating beautiful and responsive user interfaces 
                and turning complex designs into simple, intuitive web experiences.
              </p>
              <p className="text-gray-600 leading-relaxed">
                My journey in web development started with curiosity about how websites work, and now 
                I'm combining my frontend skills with AI/ML knowledge to create smarter web applications. 
                I enjoy learning new technologies and working on projects that challenge my creativity.
              </p>
            </div>

            <div className="bg-linear-to-br from-teal-50 to-emerald-50 rounded-2xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-gray-800 mb-4">What I Do</h3>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-teal-500 rounded-full mr-3"></span>
                  Frontend Development (React, Next.js, Express.js)
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-teal-500 rounded-full mr-3"></span>
                  Responsive Web Design & Mobile-First Approach
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-teal-500 rounded-full mr-3"></span>
                  UI/UX Design & User Experience Optimization
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-teal-500 rounded-full mr-3"></span>
                  Modern Web Development & Best Practices
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}