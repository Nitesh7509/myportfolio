import React, { useState } from 'react'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle form submission here
    console.log('Form submitted:', formData)
    // Reset form
    setFormData({ name: '', email: '', message: '' })
  }

  return (
    <section id="contact" className="py-24 md:py-32">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
        <div>
          <div className="relative mb-8">
            <p className="vertical-text absolute -left-10 md:-left-16 top-0 uppercase text-xs tracking-widest text-gray-500">
              Connect
            </p>
            <h2 className="text-3xl md:text-4xl font-bold uppercase">
              Let's Build Something <span className="text-primary">Amazing</span>
            </h2>
          </div>
          
          <div className="space-y-6 text-sm uppercase tracking-wider text-gray-600 dark:text-gray-400">
            <p>
              Ready to bring your ideas to life with robust MERN stack development 
              and scalable backend solutions? I'm always excited to work on innovative projects 
              that solve real-world problems through efficient code and seamless user experiences.
            </p>
            
            <div className="space-y-4">
              <div>
                <span className="text-gray-900 dark:text-gray-100 font-bold">Email</span>
                <br />
                <a 
                  href="mailto:niteshpatel75094@gmail.com" 
                  className="hover:text-primary transition-colors"
                >
                  niteshpatel75094@gmail.com
                </a>
              </div>
              
              <div>
                <span className="text-gray-900 dark:text-gray-100 font-bold">Phone</span>
                <br />
                <a 
                  href="tel:+917509477721" 
                  className="hover:text-primary transition-colors"
                >
                  +91 7509477721
                </a>
              </div>
              
              <div>
                <span className="text-gray-900 dark:text-gray-100 font-bold">Location</span>
                <br />
                Bhopal, Madhya Pradesh
              </div>
              
              <div>
                <span className="text-gray-900 dark:text-gray-100 font-bold">Availability</span>
                <br />
                Open for Backend Developer roles
              </div>
            </div>
          </div>
        </div>

        <div>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <input
                type="text"
                name="name"
                placeholder="YOUR NAME"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-0 py-4 bg-transparent border-0 border-b border-gray-300 dark:border-gray-700 text-sm uppercase tracking-wider placeholder-gray-500 focus:border-primary focus:outline-none transition-colors"
              />
            </div>
            
            <div>
              <input
                type="email"
                name="email"
                placeholder="YOUR EMAIL"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-0 py-4 bg-transparent border-0 border-b border-gray-300 dark:border-gray-700 text-sm uppercase tracking-wider placeholder-gray-500 focus:border-primary focus:outline-none transition-colors"
              />
            </div>
            
            <div>
              <textarea
                name="message"
                placeholder="YOUR MESSAGE"
                value={formData.message}
                onChange={handleChange}
                required
                rows="6"
                className="w-full px-0 py-4 bg-transparent border-0 border-b border-gray-300 dark:border-gray-700 text-sm uppercase tracking-wider placeholder-gray-500 focus:border-primary focus:outline-none transition-colors resize-none"
              />
            </div>
            
            <button
              type="submit"
              className="group flex items-center space-x-2 text-sm uppercase tracking-wider hover:text-primary transition-colors"
            >
              <span>Send Message</span>
              <span className="material-icons text-base group-hover:translate-x-1 transition-transform">
                arrow_forward
              </span>
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

export default Contact