import React from 'react';
import { Phone, Mail, MapPin, MessageCircle, Clock, Globe } from 'lucide-react';

const Contact = () => {
  return (
    <div className="contact-page">
      {/* Contact Header */}
      <section className="bg-main py-16 text-center border-bottom">
        <div className="container">
          <h1 className="text-4xl mb-4">Get In Touch</h1>
          <p className="text-gray max-w-xl mx-auto">
            Have questions about a product or bulk orders? We're here to help you make your event special.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {/* Contact Cards */}
            <div className="contact-card card p-8 text-center flex flex-col items-center">
              <div className="w-14 h-14 bg-primary-light text-primary rounded-circle flex items-center justify-center mb-6">
                <Phone size={24} />
              </div>
              <h3 className="text-xl mb-2">Call Us</h3>
              <p className="text-gray mb-4">Direct conversation for quick queries</p>
              <a href="tel:+919876543210" className="text-primary font-bold text-lg">+91 98765 43210</a>
            </div>

            <div className="contact-card card p-8 text-center flex flex-col items-center">
              <div className="w-14 h-14 bg-accent-light text-accent-dark rounded-circle flex items-center justify-center mb-6">
                <MessageCircle size={24} />
              </div>
              <h3 className="text-xl mb-2">WhatsApp Chat</h3>
              <p className="text-gray mb-4">Message us anytime for catalogs</p>
              <a href="https://wa.me/919876543210" className="btn btn-primary px-6">Chat Now</a>
            </div>

            <div className="contact-card card p-8 text-center flex flex-col items-center">
              <div className="w-14 h-14 bg-secondary-light text-secondary-dark rounded-circle flex items-center justify-center mb-6">
                <Mail size={24} />
              </div>
              <h3 className="text-xl mb-2">Email Us</h3>
              <p className="text-gray mb-4">For partnership and business queries</p>
              <a href="mailto:info@tanureturngifts.com" className="text-secondary-dark font-bold text-lg">info@tanureturngifts.com</a>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
            {/* Location & Details */}
            <div className="location-info">
              <h2 className="text-3xl mb-8">Our Presence</h2>
              
              <div className="flex gap-4 mb-8">
                <div className="text-primary mt-1"><MapPin size={24} /></div>
                <div>
                  <h4 className="text-lg font-bold">Main Store - Chennai</h4>
                  <p className="text-gray">No. 123, Gifting Street, T. Nagar,<br />Chennai, Tamil Nadu - 600017</p>
                </div>
              </div>

              <div className="flex gap-4 mb-8">
                <div className="text-primary mt-1"><Clock size={24} /></div>
                <div>
                  <h4 className="text-lg font-bold">Opening Hours</h4>
                  <p className="text-gray">Monday - Saturday: 10:00 AM - 08:30 PM<br />Sunday: 11:00 AM - 04:00 PM</p>
                </div>
              </div>

              <div className="flex gap-4 mb-8">
                <div className="text-primary mt-1"><Globe size={24} /></div>
                <div>
                  <h4 className="text-lg font-bold">Shipping Area</h4>
                  <p className="text-gray">We ship across all states in India with reliable logistics partners.</p>
                </div>
              </div>

              {/* Simple Map Placeholder */}
              <div className="map-placeholder card h-64 bg-gray-200 flex items-center justify-center mt-8">
                <div className="text-center text-gray p-8">
                  <MapPin size={40} className="mx-auto mb-2 opacity-30" />
                  <p>Interactive Map will be loaded here</p>
                  <p className="text-xs">(Integration with Google Maps API)</p>
                </div>
              </div>
            </div>

            {/* Quick Contact Form */}
            <div className="contact-form card p-12 bg-white">
              <h2 className="text-2xl mb-6">Send us a Message</h2>
              <form className="flex flex-col gap-5">
                <div className="form-group">
                  <label className="text-sm font-semibold mb-1 block">Full Name</label>
                  <input type="text" placeholder="Your Name" className="w-full p-4 border rounded-lg" required />
                </div>
                <div className="form-group">
                  <label className="text-sm font-semibold mb-1 block">Email Address</label>
                  <input type="email" placeholder="Your Email" className="w-full p-4 border rounded-lg" required />
                </div>
                <div className="form-group">
                  <label className="text-sm font-semibold mb-1 block">Subject</label>
                  <input type="text" placeholder="What are you inquiring about?" className="w-full p-4 border rounded-lg" />
                </div>
                <div className="form-group">
                  <label className="text-sm font-semibold mb-1 block">Your Message</label>
                  <textarea rows="8" placeholder="Write your message here..." className="w-full p-4 border rounded-lg" required></textarea>
                </div>
                <button type="submit" className="btn btn-primary py-4 text-lg">Send Message</button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
