import React, { useState } from 'react';
import { Send, Phone, CheckCircle, Package } from 'lucide-react';

const BulkOrders = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bulk-orders-page py-16">
      <div className="container">
        <div className="section-header text-center mb-12">
          <h1 className="text-4xl mb-4">Bulk Orders & Wholesale</h1>
          <p className="text-gray max-w-2xl mx-auto">
            Planning a big event? Get exclusive wholesale pricing and personalized service for orders above 50 units. We cater to weddings, corporate events, and large celebrations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          {/* Why Bulk Buy Section */}
          <div className="bulk-info card p-8 bg-primary-light border-none">
            <h2 className="text-2xl mb-6">Why Choose Us for Bulk Orders?</h2>
            <div className="feature-list">
              <div className="flex gap-4 mb-6">
                <div className="bg-white p-3 rounded-circle text-primary shadow-sm"><Package size={24} /></div>
                <div>
                  <h3 className="text-lg">Massive Discounts</h3>
                  <p className="text-sm text-gray">Save up to 40% on retail prices when ordering in large quantities.</p>
                </div>
              </div>
              <div className="flex gap-4 mb-6">
                <div className="bg-white p-3 rounded-circle text-primary shadow-sm"><CheckCircle size={24} /></div>
                <div>
                  <h3 className="text-lg">Quality Assurance</h3>
                  <p className="text-sm text-gray">Every single piece in your bulk order goes through a strict quality check.</p>
                </div>
              </div>
              <div className="flex gap-4 mb-6">
                <div className="bg-white p-3 rounded-circle text-primary shadow-sm"><Phone size={24} /></div>
                <div>
                  <h3 className="text-lg">Personalized Service</h3>
                  <p className="text-sm text-gray">Dedicated account manager to track your order from production to delivery.</p>
                </div>
              </div>
            </div>

            <div className="contact-box mt-8 p-6 bg-white rounded-lg border-gold">
              <p className="font-bold mb-2">Need immediate assistance?</p>
              <p className="text-2xl font-bold text-primary-dark">+91 98765 43210</p>
              <p className="text-sm text-gray">Available 10 AM - 8 PM (Mon-Sat)</p>
            </div>
          </div>

          {/* Inquiry Form */}
          <div className="inquiry-form card p-8">
            {!submitted ? (
              <>
                <h2 className="text-2xl mb-6">Get a Wholesale Quote</h2>
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="form-group">
                      <label className="text-sm font-semibold mb-1 block">Full Name</label>
                      <input type="text" placeholder="Your Name" className="w-full p-2 border rounded-lg" required />
                    </div>
                    <div className="form-group">
                      <label className="text-sm font-semibold mb-1 block">Phone Number</label>
                      <input type="tel" placeholder="Your Mobile Number" className="w-full p-2 border rounded-lg" required />
                    </div>
                  </div>
                  
                  <div className="form-group">
                    <label className="text-sm font-semibold mb-1 block">Occasion</label>
                    <select className="w-full p-2 border rounded-lg" required>
                      <option value="">Select Occasion</option>
                      <option value="wedding">Wedding</option>
                      <option value="birthday">Birthday</option>
                      <option value="baby-shower">Baby Shower</option>
                      <option value="corporate">Corporate Event</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
 
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                     <div className="form-group">
                       <label className="text-sm font-semibold mb-1 block">Expected Quantity</label>
                       <input type="number" placeholder="Min 50 units" className="w-full p-2 border rounded-lg" min="50" required />
                     </div>
                     <div className="form-group">
                       <label className="text-sm font-semibold mb-1 block">Total Budget (₹)</label>
                       <input type="text" placeholder="Your approximate budget" className="w-full p-2 border rounded-lg" />
                     </div>
                   </div>
 
                   <div className="form-group">
                     <label className="text-sm font-semibold mb-1 block">Specific Requirements / Message</label>
                     <textarea rows="3" placeholder="Tell us more about what you're looking for..." className="w-full p-2 border rounded-lg"></textarea>
                   </div>
 
                   <button type="submit" className="btn btn-primary py-3 flex justify-center items-center gap-2">
                     <Send size={18} /> Submit Inquiry
                   </button>
                 </form>
               </>
             ) : (
               <div className="success-message text-center py-12">
                 <div className="bg-accent-light text-accent-dark w-20 h-20 rounded-circle flex items-center justify-center mx-auto mb-6">
                   <CheckCircle size={40} />
                 </div>
                 <h2 className="text-2xl mb-4">Inquiry Received!</h2>
                 <p className="text-gray mb-8">Thank you for your interest. Our team will review your requirements and get back to you with the best wholesale prices within 24 hours.</p>
                 <button onClick={() => setSubmitted(false)} className="btn btn-outline">Send another inquiry</button>
               </div>
             )}
           </div>
         </div>
       </div>
     </div>
   );
 };

export default BulkOrders;
