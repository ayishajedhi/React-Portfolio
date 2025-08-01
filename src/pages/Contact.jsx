import React from 'react'

function Contact() {
  return (
    <div>
         
        <main className="flex-grow flex items-center justify-center px-4 py-12">
           
        <form className="w-full max-w-2xl bg-white shadow-lg rounded-lg p-8 space-y-6">
            <h1 className="text-4xl font-bold text-blue-600 items-center underline mb-6">Contact Me</h1>
          <div>
            <label htmlFor="name" className="block font-semibold">Full Name</label>
            <input type="text" id="name" name="name" required minLength={4} maxLength={20}
              className="w-full border border-gray-300 rounded px-3 py-2 mt-1 focus:outline-none focus:ring-2 focus:ring-pink-300" />
          </div>

          <div>
            <label htmlFor="email" className="block font-semibold">Email</label>
            <input type="email" id="email" name="email" required
              className="w-full border border-gray-300 rounded px-3 py-2 mt-1 focus:outline-none focus:ring-2 focus:ring-pink-300" />
          </div>

          <div>
            <label htmlFor="phone" className="block font-semibold">Phone Number</label>
            <input type="tel" id="phone" name="phone" pattern="[0-9]{10}" required
              placeholder="e.g. 1234567890"
              className="w-full border border-gray-300 rounded px-3 py-2 mt-1 focus:outline-none focus:ring-2 focus:ring-pink-300" />
          </div>

          <div>
            <label htmlFor="gender" className="block font-semibold">Gender</label>
            <select id="gender" name="gender" required
              className="w-full border border-gray-300 rounded px-3 py-2 mt-1 focus:outline-none focus:ring-2 focus:ring-pink-300">
              <option value="">Select</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div>
            <label htmlFor="dob" className="block font-semibold">Date of Birth</label>
            <input type="date" id="dob" name="dob" required
              className="w-full border border-gray-300 rounded px-3 py-2 mt-1 focus:outline-none focus:ring-2 focus:ring-pink-300" />
          </div>

          <div>
            <label htmlFor="country" className="block font-semibold">Country</label>
            <select id="country" name="country" required
              className="w-full border border-gray-300 rounded px-3 py-2 mt-1 focus:outline-none focus:ring-2 focus:ring-pink-300">
              <option value="">Choose your country</option>
              <option value="india">India</option>
              <option value="uae">UAE</option>
              <option value="usa">USA</option>
              <option value="uk">UK</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div>
            <label htmlFor="subject" className="block font-semibold">Subject</label>
            <input type="text" id="subject" name="subject" required
              className="w-full border border-gray-300 rounded px-3 py-2 mt-1 focus:outline-none focus:ring-2 focus:ring-pink-300" />
          </div>

          <div>
            <label htmlFor="message" className="block font-semibold">Message</label>
            <textarea id="message" name="message" rows="4" required
              className="w-full border border-gray-300 rounded px-3 py-2 mt-1 focus:outline-none focus:ring-2 focus:ring-pink-300"></textarea>
          </div>

          <div className="flex items-center">
            <input type="checkbox" id="newsletter" name="subscribe" value="yes" className="mr-2" />
            <label htmlFor="newsletter" className="font-medium">Subscribe to newsletter</label>
          </div>

          <div>
            <label htmlFor="date" className="block font-semibold">Preferred Date</label>
            <input type="date" id="date" name="date"
              className="w-full border border-gray-300 rounded px-3 py-2 mt-1 focus:outline-none focus:ring-2 focus:ring-pink-300" />
          </div>

          <div className="flex gap-4">
            <button type="submit"
              className="bg-pink-500 text-white font-semibold px-6 py-2 rounded hover:bg-pink-600 transition">
              Submit
            </button>
            <button type="reset"
              className="bg-gray-400 text-white font-semibold px-6 py-2 rounded hover:bg-gray-500 transition">
              Reset
            </button>
          </div>
        </form>
      </main>
    </div>
  )
}

export default Contact
