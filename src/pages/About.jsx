import React from 'react';
import { Award, Users, Heart, Target } from 'lucide-react';

const About = () => {
  return (
    <div className="about-page">
      {/* About Hero */}
      <section className="bg-primary-light py-20 text-center">
        <div className="container">
          <h1 className="text-5xl mb-6">Our Story</h1>
          <p className="text-lg text-gray max-w-2xl mx-auto">
            Spreading joy and celebrating togetherness through elegant, thoughtful, and premium return gifts since 2015.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div className="about-image card h-96 overflow-hidden">
              <img src="/images/hero.png" alt="Our Store" className="w-full h-full object-fit-cover" />
            </div>
            <div className="about-content">
              <h2 className="text-3xl mb-6">Born from a Passion for Gifting</h2>
              <p className="text-gray mb-6 leading-relaxed">
                TANU RETURN GIFTS started in the heart of Chennai with a simple idea: every occasion, big or small, deserves a memorable ending. We realized that finding the right return gift that balances quality, tradition, and budget was a major challenge for many families.
              </p>
              <p className="text-gray mb-8 leading-relaxed">
                Today, we are proud to be one of Chennai's most trusted gifting partners, serving thousands of customers for weddings, birthdays, and corporate events across India.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="flex gap-3">
                  <div className="text-primary"><Target size={24} /></div>
                  <div>
                    <h4 className="font-bold">Our Mission</h4>
                    <p className="text-xs text-gray">To make premium gifting accessible and stress-free for everyone.</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="text-primary"><Heart size={24} /></div>
                  <div>
                    <h4 className="font-bold">Our Value</h4>
                    <p className="text-xs text-gray">Quality, integrity, and customer happiness in every box.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-main border-y">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <p className="text-4xl font-bold text-primary-dark mb-1">8+</p>
              <p className="text-gray text-sm">Years of Experience</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-primary-dark mb-1">10k+</p>
              <p className="text-gray text-sm">Happy Customers</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-primary-dark mb-1">500+</p>
              <p className="text-gray text-sm">Product Varieties</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-primary-dark mb-1">100%</p>
              <p className="text-gray text-sm">Quality Guaranteed</p>
            </div>
          </div>
        </div>
      </section>

      {/* Team/Philosophy */}
      <section className="py-20 bg-white">
        <div className="container text-center">
          <h2 className="text-3xl mb-12">What Makes Us Different?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="feature-card p-8 card border-none shadow-sm hover:shadow-lg transition">
              <div className="w-16 h-16 bg-primary-light text-primary rounded-circle flex items-center justify-center mx-auto mb-6">
                <Award size={30} />
              </div>
              <h3 className="text-xl mb-4">Curated Selection</h3>
              <p className="text-gray text-sm">We don't sell everything. We only sell what we would be proud to gift our own families.</p>
            </div>
            <div className="feature-card p-8 card border-none shadow-sm hover:shadow-lg transition">
              <div className="w-16 h-16 bg-accent-light text-accent-dark rounded-circle flex items-center justify-center mx-auto mb-6">
                <Users size={30} />
              </div>
              <h3 className="text-xl mb-4">Customer First</h3>
              <p className="text-gray text-sm">Our team is always available via WhatsApp to help you choose the right gift for your budget.</p>
            </div>
            <div className="feature-card p-8 card border-none shadow-sm hover:shadow-lg transition">
              <div className="w-16 h-16 bg-secondary-light text-secondary-dark rounded-circle flex items-center justify-center mx-auto mb-6">
                <Target size={30} />
              </div>
              <h3 className="text-xl mb-4">India-wide Delivery</h3>
              <p className="text-gray text-sm">From Chennai to Kashmir, we ensure your bulk orders reach safely and on time.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
