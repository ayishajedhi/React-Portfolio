import React from 'react'

function Project() {
  return (
    <div>
      <main className="flex-grow container mx-auto px-6 py-12">
        <div className="max-w-3xl mx-auto bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-2xl font-semibold text-pink-700 underline mb-6">Project List</h2>

          <ol className="space-y-8 list-decimal list-inside text-gray-700">
            <li>
              <h3 className="text-xl font-bold text-cyan-700">Weather App</h3>
              <p className="mt-2">
                A simple web app that shows weather information using a public API.
              </p>
            </li>

            <li>
              <h3 className="text-xl font-bold text-green-900">Portfolio Website</h3>
              <p className="mt-2">
                This portfolio site, built using HTML and React, showcases my projects and skills.
              </p>
            </li>

            <li>
              <h3 className="text-xl font-bold text-indigo-500">Task Tracker</h3>
              <p className="mt-2">
                A basic to-do list application to manage daily tasks effectively.
              </p>
            </li>
          </ol>
        </div>
      </main>
    </div>
  )
}

export default Project
