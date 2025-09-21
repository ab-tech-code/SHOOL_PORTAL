// pages/Admission.js
import { Link } from "react-router-dom";
import "./Admissions.css";
import Footer from "../components/Footer";


export default function Admissions() {
  return (
    <div className="admission">
      <section className="admission-hero">
        <div className="hero-content">
          <h1>Admissions</h1>
          <p>
            Join the University of Abuja and be part of a vibrant academic
            community dedicated to excellence in learning, research, and
            innovation.
          </p>
        </div>
      </section>

      {/* Admission Info */}
      <section className="admission-info">
        <h2>Why Choose UniAbuja?</h2>
        <div className="info-cards">
          <div className="info-card">
            <h3>Undergraduate Programs</h3>
            <p>
              Explore a wide range of undergraduate courses designed to build a
              solid foundation for your career.
            </p>
          </div>
          <div className="info-card">
            <h3>Postgraduate Studies</h3>
            <p>
              Advance your knowledge with our diverse postgraduate programs,
              guided by experienced faculty members.
            </p>
          </div>
          <div className="info-card">
            <h3>International Students</h3>
            <p>
              We welcome students from around the world, providing a rich and
              inclusive learning environment.
            </p>
          </div>
        </div>
      </section>

      {/* Apply Now Section */}
      <section className="apply-now">
        <h2>Ready to Apply?</h2>
        <p>
          Take the first step towards your academic journey at the University of
          Abuja. Click the button below to begin your registration process.
        </p>
        <Link to="/register" className="apply-btn">
          Apply Now
        </Link>
      </section>

      {/* FAQ Section */}
      <section className="faq">
        <h2>Admission FAQs</h2>
        <div className="faq-item">
          <h3>When does the admission process start?</h3>
          <p>
            Admissions usually open in the first quarter of every year. Updates
            are posted on the official university portal.
          </p>
        </div>
        <div className="faq-item">
          <h3>What documents are required for application?</h3>
          <p>
            You will need your O'level results, JAMB score (for undergraduates),
            transcripts (for postgraduates), and a passport photograph.
          </p>
        </div>
        <div className="faq-item">
          <h3>Can I apply online?</h3>
          <p>
            Yes! The entire admission process is available online through our
            registration portal.
          </p>
        </div>
      </section>
      <Footer />
    </div>
  );
}
