import React from "react";
import "./Contact.css";
import Footer from "../components/Footer";

export default function Contact() {
  return (
    <div className="contact">
      {/* Hero Section */}
      <section className="contact-hero">
        <h1>Contact Us</h1>
        <p>
          Have questions or need assistance? Reach out to the University of Abuja.
        </p>
      </section>

      {/* Contact Info */}
      <section className="contact-info">
        <div className="info-card">
          <h3>📍 Address</h3>
          <p>University of Abuja, Airport Road, Gwagwalada, Abuja, Nigeria</p>
        </div>
        <div className="info-card">
          <h3>📞 Phone</h3>
          <p>+234 803 123 4567</p>
        </div>
        <div className="info-card">
          <h3>📧 Email</h3>
          <p>info@uniabuja.edu.ng</p>
        </div>
      </section>

      {/* Contact Form */}
      <section className="contact-form">
        <h2>Send Us a Message</h2>
        <form>
          <input type="text" placeholder="Your Full Name" required />
          <input type="email" placeholder="Your Email" required />
          <textarea placeholder="Your Message" rows="5" required></textarea>
          <button type="submit">Send Message</button>
        </form>
      </section>

      {/* Map Section */}
      <section className="contact-map">
        <h2>Find Us on the Map</h2>
        <div className="map-container">
          <iframe
            title="University of Abuja Map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3940.907073466119!2d7.1779206750183!3d8.98069829107872!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x104e7b7e78077751%3A0x8853b302787bb4f3!2sUniversity%20Of%20Abuja%2C%20Main%20Campus!5e0!3m2!1sen!2sng!4v1757877294728!5m2!1sen!2sng"
            width="100%"
            height="400"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="contact-faq">
        <h2>Frequently Asked Questions</h2>
        <div className="faq-item">
          <h3>How can I apply for admission?</h3>
          <p>
            You can apply online through our Admission portal. Visit the
            Admissions page for details.
          </p>
        </div>
        <div className="faq-item">
          <h3>What are the office hours?</h3>
          <p>Our offices are open Monday to Friday, 8:00 AM to 4:00 PM.</p>
        </div>
        <div className="faq-item">
          <h3>How do I get transcripts?</h3>
          <p>
            Transcripts can be requested through the University Registry. Please
            contact the records office.
          </p>
        </div>
      </section>
      <Footer />
    </div>
  );
}
