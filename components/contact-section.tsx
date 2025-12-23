'use client'

import { useState, FormEvent } from 'react'

const CONTACT_CONTENT = {
  title: "Let's Build the Future of Education Together",
  introduction: "Want to partner, collaborate, or learn more about Prolync? Reach out — we'd love to hear from you",
}

interface FormData {
  name: string
  email: string
  organization: string
  message: string
}

interface FormErrors {
  name?: string
  email?: string
  message?: string
}

export default function ContactSection() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    organization: '',
    message: '',
  })

  const [errors, setErrors] = useState<FormErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {}

    // Name validation
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required'
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters'
    }

    // Email validation
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address'
    }

    // Message validation
    if (!formData.message.trim()) {
      newErrors.message = 'Message is required'
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters'
    } else if (formData.message.trim().length > 1000) {
      newErrors.message = 'Message must not exceed 1000 characters'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSubmitStatus('idle')

    if (!validateForm()) {
      return
    }

    setIsSubmitting(true)

    try {
      // Simulate API call - replace with actual endpoint
      await new Promise((resolve) => setTimeout(resolve, 1500))

      // For now, just log the form data
      console.log('Form submitted:', formData)

      setSubmitStatus('success')

      // Clear form on success
      setFormData({
        name: '',
        email: '',
        organization: '',
        message: '',
      })
      setErrors({})

      // Reset success message after 5 seconds
      setTimeout(() => {
        setSubmitStatus('idle')
      }, 5000)
    } catch (error) {
      console.error('Form submission error:', error)
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))

    // Clear error for this field when user starts typing
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }))
    }
  }

  // Encode the office address and build a key-less embed URL using the q=...&output=embed pattern
  // This avoids using the opaque "pb" string and works without an API key in most cases.
  const _mapAddress = encodeURIComponent(
    'Crescent Innovation and Incubation Council, Seethakathi Estate, B.S. Abdur Rahman Crescent Institute of Science and Technology, GST Rd, Vandalur, Tamil Nadu 600048'
  )
  const mapSrc = `https://www.google.com/maps?q=${_mapAddress}&output=embed`

  return (
    <section id="contact" className="relative bg-gray-50" aria-labelledby="contact-heading">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6">
        <div className="py-12 md:py-20">
          {/* Institutional Partners Slider */}
          <div className="mb-16 md:mb-24">
            <div className="text-center mb-10">
              <h3 className="mb-3 text-2xl font-bold text-gray-900 sm:text-3xl">
                <span className="text-yellow-500">Institutional</span> Collaboration Partners
              </h3>
              <p className="text-base text-gray-500">
                Partnering with leading institutions through signed LoIs.
              </p>
            </div>

            <div className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl bg-gradient-to-r from-blue-50/50 via-purple-50/50 to-blue-50/50 p-8 shadow-sm backdrop-blur-sm">
              <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-white/80 to-transparent"></div>
              <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-white/80 to-transparent"></div>

              <div className="logo-carousel">
                <div className="logo-track">
                  {/* Create a seamless loop with enough duplicates */}
                  {[
                    // Base set
                    '/images/imgpro1.jpg', '/images/imgpro3.jpg', '/images/imgpro21.jpg',
                    // Duplicate 1
                    '/images/imgpro1.jpg', '/images/imgpro3.jpg', '/images/imgpro21.jpg',
                    // Duplicate 2
                    '/images/imgpro1.jpg', '/images/imgpro3.jpg', '/images/imgpro21.jpg',
                    // Duplicate 3
                    '/images/imgpro1.jpg', '/images/imgpro3.jpg', '/images/imgpro21.jpg',
                    // Duplicate 4
                    '/images/imgpro1.jpg', '/images/imgpro3.jpg', '/images/imgpro21.jpg',
                    // Duplicate 5
                    '/images/imgpro1.jpg', '/images/imgpro3.jpg', '/images/imgpro21.jpg',

                    // Second set for the infinite scroll continuity (must match the first set's width)
                    // Base set
                    '/images/imgpro1.jpg', '/images/imgpro3.jpg', '/images/imgpro21.jpg',
                    // Duplicate 1
                    '/images/imgpro1.jpg', '/images/imgpro3.jpg', '/images/imgpro21.jpg',
                    // Duplicate 2
                    '/images/imgpro1.jpg', '/images/imgpro3.jpg', '/images/imgpro21.jpg',
                    // Duplicate 3
                    '/images/imgpro1.jpg', '/images/imgpro3.jpg', '/images/imgpro21.jpg',
                    // Duplicate 4
                    '/images/imgpro1.jpg', '/images/imgpro3.jpg', '/images/imgpro21.jpg',
                    // Duplicate 5
                    '/images/imgpro1.jpg', '/images/imgpro3.jpg', '/images/imgpro21.jpg',
                  ].map((logo, index) => (
                    <div key={index} className="logo-item px-4">
                      <div className="flex h-24 w-full items-center justify-center rounded-xl bg-white p-6 shadow-md transition-all hover:shadow-lg">
                        <img
                          src={logo}
                          alt={`Partner Logo ${index + 1}`}
                          className="max-h-20 w-auto object-contain scale-95 hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Section header */}
          <div className="mx-auto max-w-3xl pb-12 text-center md:pb-16">
            <h2
              id="contact-heading"
              className="animate-[gradient_6s_linear_infinite] bg-[linear-gradient(to_right,theme(colors.gray.700),theme(colors.indigo.600),theme(colors.gray.800),theme(colors.indigo.700),theme(colors.gray.700))] bg-[length:200%_auto] bg-clip-text px-4 pb-4 font-nacelle text-2xl font-semibold leading-tight text-transparent sm:text-3xl md:text-4xl"
            >
              {CONTACT_CONTENT.title}
            </h2>
            <p
              className="px-4 text-base leading-relaxed text-gray-700 sm:text-lg"
            >
              {CONTACT_CONTENT.introduction}
            </p>
          </div>

          {/* Contact Info Cards */}
          <div className="mx-auto max-w-5xl mb-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {/* Phone */}
            <div className="bg-white rounded-xl p-6 shadow-md hover-lift text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-blue-100 mb-4">
                <svg className="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2">Phone</h3>
              <a href="tel:+916385499454" className="text-lg font-semibold text-gray-900 hover:text-blue-600 transition-colors">
                +91 63854 99454
              </a>
            </div>

            {/* Email */}
            <div className="bg-white rounded-xl p-6 shadow-md hover-lift text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-green-100 mb-4">
                <svg className="h-6 w-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2">Email</h3>
              <a href="mailto:contact@prolync.in" className="text-lg font-semibold text-gray-900 hover:text-green-600 transition-colors break-all">
                contact@prolync.in
              </a>
            </div>

            {/* Location */}
            <div className="bg-white rounded-xl p-6 shadow-md hover-lift text-center sm:col-span-2 lg:col-span-1">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-purple-100 mb-4">
                <svg className="h-6 w-6 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2">Location</h3>
              <p className="text-sm text-gray-900 leading-relaxed">
                Block 2, Off No. 14, CIIC Campus, <br />
                Crescent University, GST Road,<br />
                Vandalur, Chennai, Tamil Nadu – 600048.
              </p>
            </div>
          </div>

          {/* Map and Form Section */}
          <div className="mx-auto max-w-6xl grid gap-8 lg:grid-cols-2">
            {/* Google Map */}
            <div className="rounded-2xl overflow-hidden shadow-lg h-[400px] lg:h-auto">
              <iframe
                src={mapSrc}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Prolync Office Location"
              ></iframe>
            </div>

            {/* Contact form */}
            <div>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name field */}
                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block text-sm font-medium text-gray-700"
                  >
                    Name <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`w-full rounded-lg border px-4 py-3 text-gray-900 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 ${errors.name
                      ? 'border-red-500 bg-red-50'
                      : 'border-gray-300 bg-white'
                      }`}
                    placeholder="Your name"
                    required
                    minLength={2}
                    aria-required="true"
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? 'name-error' : undefined}
                  />
                  {errors.name && (
                    <p id="name-error" className="mt-1 text-sm text-red-600">
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* Email field */}
                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-medium text-gray-700"
                  >
                    Email <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full rounded-lg border px-4 py-3 text-gray-900 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 ${errors.email
                      ? 'border-red-500 bg-red-50'
                      : 'border-gray-300 bg-white'
                      }`}
                    placeholder="your.email@example.com"
                    required
                    pattern="[^\s@]+@[^\s@]+\.[^\s@]+"
                    aria-required="true"
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                  />
                  {errors.email && (
                    <p id="email-error" className="mt-1 text-sm text-red-600">
                      {errors.email}
                    </p>
                  )}
                </div>

                {/* Organization field */}
                <div>
                  <label
                    htmlFor="organization"
                    className="mb-2 block text-sm font-medium text-gray-700"
                  >
                    Organization <span className="text-gray-500">(Optional)</span>
                  </label>
                  <input
                    type="text"
                    id="organization"
                    name="organization"
                    value={formData.organization}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Your organization or institution"
                  />
                </div>

                {/* Message field */}
                <div>
                  <label
                    htmlFor="message"
                    className="mb-2 block text-sm font-medium text-gray-700"
                  >
                    Message <span className="text-red-600">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={6}
                    className={`w-full rounded-lg border px-4 py-3 text-gray-900 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 ${errors.message
                      ? 'border-red-500 bg-red-50'
                      : 'border-gray-300 bg-white'
                      }`}
                    placeholder="Tell us about your inquiry, partnership opportunity, or how we can help..."
                    required
                    minLength={10}
                    maxLength={1000}
                    aria-required="true"
                    aria-invalid={!!errors.message}
                    aria-describedby={errors.message ? 'message-error' : undefined}
                  />
                  {errors.message && (
                    <p id="message-error" className="mt-1 text-sm text-red-600">
                      {errors.message}
                    </p>
                  )}
                  <p className="mt-1 text-sm text-gray-500">
                    {formData.message.length}/1000 characters
                  </p>
                </div>

                {/* Submit button */}
                <div>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn group min-h-[44px] w-full bg-gradient-to-t from-blue-600 to-blue-500 bg-[length:100%_100%] bg-[bottom] text-white shadow-[inset_0px_1px_0px_0px_theme(colors.white/.16)] hover:bg-[length:100%_150%] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center justify-center">
                        <svg
                          className="-ml-1 mr-3 h-5 w-5 animate-spin text-white"
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                          ></circle>
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                          ></path>
                        </svg>
                        Sending...
                      </span>
                    ) : (
                      <span className="relative inline-flex items-center">
                        Send Message
                        <span className="ml-1 tracking-normal text-blue-300 transition-transform group-hover:translate-x-0.5">
                          →
                        </span>
                      </span>
                    )}
                  </button>
                </div>

                {/* Success message */}
                {submitStatus === 'success' && (
                  <div
                    className="rounded-lg border border-green-200 bg-green-50 p-4"
                    role="alert"
                  >
                    <div className="flex">
                      <svg
                        className="h-5 w-5 text-green-600"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                        aria-hidden="true"
                      >
                        <path
                          fillRule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                          clipRule="evenodd"
                        />
                      </svg>
                      <div className="ml-3">
                        <p className="text-sm font-medium text-green-800">
                          Message sent successfully!
                        </p>
                        <p className="mt-1 text-sm text-green-700">
                          Thank you for reaching out. We'll get back to you soon.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Error message */}
                {submitStatus === 'error' && (
                  <div
                    className="rounded-lg border border-red-200 bg-red-50 p-4"
                    role="alert"
                  >
                    <div className="flex">
                      <svg
                        className="h-5 w-5 text-red-600"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                        aria-hidden="true"
                      >
                        <path
                          fillRule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                          clipRule="evenodd"
                        />
                      </svg>
                      <div className="ml-3">
                        <p className="text-sm font-medium text-red-800">
                          Something went wrong
                        </p>
                        <p className="mt-1 text-sm text-red-700">
                          Please try again later or contact us directly.
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .logo-carousel {
          overflow: hidden;
          width: 100%;
          padding: 10px 0;
        }

        .logo-track {
          display: flex;
          animation: scroll 80s linear infinite; /* Slower animation for smooth flow */
          width: calc(250px * 36); /* 250px item width * 36 items (18 original + 18 duplicate) */
        }

        .logo-item {
          flex-shrink: 0;
          width: 250px; /* Desktop: ~4 items visible */
          display: flex;
          justify-content: center;
          align-items: center;
        }

        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        /* Pause animation on hover */
        .logo-carousel:hover .logo-track {
          animation-play-state: paused;
        }

        /* Responsive adjustments */
        @media (max-width: 1024px) {
           .logo-track {
            width: calc(50% * 16);
          }
          .logo-item {
            width: 50%; /* Tablet: 2 logos */
          }
        }

        @media (max-width: 640px) {
          .logo-track {
            width: calc(100% * 16);
          }
          .logo-item {
            width: 100%; /* Mobile: 1 logo */
          }
        }
      `}</style>
    </section>
  )
}
