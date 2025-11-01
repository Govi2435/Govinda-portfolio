"use client"

import type React from "react"
import { useState } from "react"

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const mailto = `mailto:govindapp2403@gmail.com?subject=Portfolio Inquiry from ${formData.name}&body=${encodeURIComponent(formData.message)}`
    window.location.href = mailto
    setFormData({ name: "", email: "", message: "" })
  }

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-16 text-center">
          <h2 className="text-4xl lg:text-5xl font-bold gradient-text mb-4">Let's Work Together</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Open for exciting opportunities and collaborations. Let's build something amazing together.
          </p>
        </div>

        {/* Contact Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <a
            href="mailto:govindapp2403@gmail.com"
            className="glass p-6 rounded-xl text-center hover:border-primary transition-colors"
          >
            <div className="text-3xl mb-3">✉️</div>
            <h3 className="font-semibold mb-2">Email</h3>
            <p className="text-sm text-muted-foreground break-all">govindapp2403@gmail.com</p>
          </a>

          <a
            href="tel:+917383150442"
            className="glass p-6 rounded-xl text-center hover:border-primary transition-colors"
          >
            <div className="text-3xl mb-3">📱</div>
            <h3 className="font-semibold mb-2">Phone</h3>
            <p className="text-sm text-muted-foreground">+91 7383150442</p>
          </a>

          <div className="glass p-6 rounded-xl text-center">
            <div className="text-3xl mb-3">📍</div>
            <h3 className="font-semibold mb-2">Location</h3>
            <p className="text-sm text-muted-foreground">Anand, Gujarat, India</p>
          </div>

          <a
            href="https://www.linkedin.com/in/govinda-prajapati-56b20725b/"
            target="_blank"
            rel="noopener noreferrer"
            className="glass p-6 rounded-xl text-center hover:border-primary transition-colors hover:border-secondary"
          >
            <div className="text-3xl mb-3">💼</div>
            <h3 className="font-semibold mb-2">LinkedIn</h3>
            <p className="text-sm text-muted-foreground">Connect with me</p>
          </a>
        </div>

        {/* Contact Form */}
        <form onSubmit={handleSubmit} className="glass rounded-xl p-8 border-t-2 border-t-primary">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              required
              className="bg-input border border-border rounded-lg px-4 py-3 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              required
              className="bg-input border border-border rounded-lg px-4 py-3 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <textarea
            name="message"
            placeholder="Your Message"
            value={formData.message}
            onChange={handleChange}
            required
            rows={5}
            className="w-full bg-input border border-border rounded-lg px-4 py-3 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary mb-6"
          />

          <button
            type="submit"
            className="w-full bg-primary text-primary-foreground font-semibold py-3 rounded-lg hover:bg-primary/90 transition-colors"
          >
            Send Message
          </button>
        </form>

        {/* Social Links */}
        <div className="mt-12 flex justify-center gap-6">
          <a
            href="https://github.com/Govi2435"
            target="_blank"
            rel="noopener noreferrer"
            className="glass p-4 rounded-lg hover:bg-primary/10 transition-colors"
            title="GitHub"
          >
            <span className="text-2xl">⚙️</span>
          </a>
          <a
            href="https://www.linkedin.com/in/govinda-prajapati-56b20725b/"
            target="_blank"
            rel="noopener noreferrer"
            className="glass p-4 rounded-lg hover:bg-primary/10 transition-colors"
            title="LinkedIn"
          >
            <span className="text-2xl">💼</span>
          </a>
          <a
            href="mailto:govindapp2403@gmail.com"
            className="glass p-4 rounded-lg hover:bg-primary/10 transition-colors"
            title="Email"
          >
            <span className="text-2xl">✉️</span>
          </a>
        </div>

        {/* Footer */}
        <div className="mt-16 pt-8 border-t border-border text-center">
          <p className="text-sm text-muted-foreground">© 2025 Govinda Prajapati. Built with passion for technology.</p>
        </div>
      </div>
    </section>
  )
}