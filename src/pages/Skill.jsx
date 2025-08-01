import React from 'react'

function Skill() {
  return (
    <div>
       
       <main className="flex-grow container mx-auto px-6 py-12">
        <div className="max-w-xl mx-auto bg-white p-6 rounded-lg shadow-md">
          <section>
            <h2 className="text-2xl font-semibold text-pink-700 underline mb-6">Top 5 Skills</h2>
            <ul className="list-disc list-inside space-y-4 text-gray-700 text-lg">
              <li><span className="font-bold text-blue-600">HTML5</span></li>
              <li><span className="font-bold text-blue-600">CSS3</span></li>
              <li><span className="font-bold text-blue-600">JavaScript</span></li>
              <li><span className="font-bold text-blue-600">Problem Solving</span></li>
              <li><span className="font-bold text-blue-600">Software Testing</span></li>
            </ul>
          </section>
        </div>
      </main>
    </div>
  )
}

export default Skill
