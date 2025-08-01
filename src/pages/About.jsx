import React from 'react'

function About() {
  return (
      <div>

          <main className="flex flex-col md:flex-row items-center justify-between p-8 md:p-16">
      
        <div className="md:w-2/3 md:pr-10">
          <h3 className="text-lg font-semibold text-brown-600 underline mb-2">About me</h3>
          <h2 className="text-xl mb-1">hello, its me</h2>
          <h1 className="text-3xl font-bold text-green-800 mb-1">AYISHATH JADEERA KH</h1>
          <h3 className="text-lg font-semibold underline mb-4">Fullstack Developer</h3>
          <p className="text-gray-800 leading-relaxed">
            Hello! I'm a passionate Web Developer with a strong focus on Full-Stack development. I specialize in building modern,
            responsive websites that deliver value and push the boundaries of innovation.
            <br /><br />
            With experience in HTML, CSS, JavaScript, React, Node.js, Express.js, and MongoDB, I bring both technical
            expertise and creative thinking to every project.
            <br /><br />
            I enjoy working in collaborative environments where I can contribute to impactful projects.
            Feel free to explore my work and reach out if you'd like to connect!
          </p>
        </div>

      
        <div className="md:w-1/3 mt-8 md:mt-0">
          <img
            src="src/assets/itsme.jpg"
            alt="Ayishath Jadeera"
            className="rounded shadow-lg w-full max-w-sm mx-auto"
          />
        </div>
      </main>
      </div>
  )
}

export default About
