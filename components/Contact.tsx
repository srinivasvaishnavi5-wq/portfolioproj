
import React, { useState } from 'react';

const Contact: React.FC = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 1500);
  };

  return (
    <section className="py-24 px-6" id="contact">
      <div className="max-w-5xl mx-auto bg-primary rounded-[3rem] p-10 md:p-20 text-white relative overflow-hidden shadow-2xl shadow-primary/20">
        {/* Background shapes */}
        <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute -top-12 -right-12 w-48 h-48 bg-white/5 rounded-full blur-2xl"></div>

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div className="space-y-8">
            <span className="inline-block px-4 py-1.5 bg-white/20 rounded-full text-[10px] font-bold uppercase tracking-widest">
              Contact Me
            </span>
            <h2 className="text-5xl md:text-6xl font-display font-bold leading-[1.1]">
              Let's craft your story.
            </h2>
            <p className="text-white/80 text-lg">
              Ready to take your content from noise to impact? Send me a message and let's start strategist.
            </p>
            <div className="flex gap-4 pt-4">
              <a
                href="https://www.linkedin.com/in/vaishnavisrinivas16/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-all text-white"
                aria-label="LinkedIn"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
              <a
                href="mailto:srinivasvaishnavi5@gmail.com"
                className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-all text-white"
                aria-label="Email"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                </svg>
              </a>
            </div>
          </div>

          {submitted ? (
            <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-10 flex flex-col items-center justify-center text-center space-y-4 animate-in fade-in duration-500">
              <span className="material-symbols-outlined text-6xl">check_circle</span>
              <h3 className="text-2xl font-bold">Message Sent!</h3>
              <p className="text-white/70">I'll get back to you within 24 hours.</p>
              <button
                onClick={() => setSubmitted(false)}
                className="mt-4 text-sm font-bold underline underline-offset-4"
              >
                Send another
              </button>
            </div>
          ) : (
            <form className="space-y-6" onSubmit={async (e) => {
              e.preventDefault();
              setIsSubmitting(true);
              const scriptUrl = import.meta.env.VITE_GOOGLE_SCRIPT_URL;

              if (!scriptUrl) {
                alert("Please configure VITE_GOOGLE_SCRIPT_URL in your .env file");
                setIsSubmitting(false);
                return;
              }

              try {
                const form = e.currentTarget;
                const formData = new FormData(form);

                // Convert to URL parameters for reliable Google Apps Script handling
                const data = new URLSearchParams();
                formData.forEach((value, key) => {
                  data.append(key, value as string);
                });

                await fetch(scriptUrl, {
                  method: 'POST',
                  body: data,
                  mode: 'no-cors' // Essential for Google Apps Script to work without CORS errors
                });

                // With 'no-cors', the response is opaque, so we assume success.
                setSubmitted(true);
                form.reset();
              } catch (error) {
                console.error("Error submitting form", error);
                alert("Something went wrong. Please try again.");
              } finally {
                setIsSubmitting(false);
              }
            }}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-xs font-bold uppercase opacity-80">Full Name</label>
                  <input
                    id="name"
                    name="name"
                    required
                    className="w-full bg-white/10 border-white/20 rounded-2xl p-4 focus:ring-2 focus:ring-white/50 focus:border-transparent transition-all placeholder:text-white/40 text-white outline-none"
                    placeholder="Your Name"
                    type="text"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-xs font-bold uppercase opacity-80">Email Address</label>
                  <input
                    id="email"
                    name="email"
                    required
                    className="w-full bg-white/10 border-white/20 rounded-2xl p-4 focus:ring-2 focus:ring-white/50 focus:border-transparent transition-all placeholder:text-white/40 text-white outline-none"
                    placeholder="hello@brand.com"
                    type="email"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label htmlFor="message" className="text-xs font-bold uppercase opacity-80">How can I help?</label>
                <textarea
                  id="message"
                  name="message"
                  required
                  className="w-full bg-white/10 border-white/20 rounded-2xl p-4 focus:ring-2 focus:ring-white/50 focus:border-transparent transition-all placeholder:text-white/40 text-white outline-none resize-none"
                  placeholder="Tell me about your goals..."
                  rows={4}
                ></textarea>
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-5 bg-white text-primary font-bold rounded-2xl hover:bg-stone-100 transition-all shadow-xl shadow-primary/20 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Sending...' : 'Send Inquiry'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default Contact;
