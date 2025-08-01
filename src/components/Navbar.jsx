import React from 'react'

function Navbar() {
  return (
    <div>
        <nav nav className="bg-gray-500 text-white py-6 text-center">
       <div className="space-x-4">
        <a href="#home" className="hover:underline">Home</a>
        <a href="#project" className="hover:underline">Project</a>
        <a href="#skill" className="hover:underline">Skill</a>
        <a href="#contact" className="hover:underline">Contact</a>
      </div>
    </nav>

    </div>
  )
}

export default Navbar
