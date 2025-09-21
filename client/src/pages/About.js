import React from "react";
import Footer from "../components/Footer";
import "./About.css";

const About = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="about-hero">
        <div className="overlay">
          <h1>About Us</h1>
          <p>
            <a href="/">Home</a> &gt; <span>About Us</span>
          </p>
        </div>
      </section>

      <section className="about-intro">
        <h2>UNIVERSITY OF ABUJA</h2>
        <p>
          The University of Abuja (UofA) was established on January 1st, 1988 as
          a dual-mode university with the mandate to run both conventional and
          distance learning academic programmes. It was the first University in
          the country to assume such a dual mandate at inception.
        </p>
        <p>
          The university currently has nine faculties, the College of Health
          Sciences, a School of Remedial Studies, a Centre for Distance
          Learning, an Institute of Education, and a School of Postgraduate
          Studies, among others. All existing programmes, centres and institutes
          are highlighted on the drop-down menu.
        </p>
        <p>
          The UofA of Nigeria has a student population of{" "}
          <strong>55,364</strong> and a staff strength of{" "}
          <strong>3,362</strong>.
        </p>
      </section>

      {/* Vision & Mission */}
      <section className="vision-mission">
        <div className="vm-card">
          <h3>Our Vision</h3>
          <p>
            To develop an institution of higher learning that combines academic
            excellence with the pursuit of the unity of Nigeria.
          </p>
        </div>
        <div className="vm-card">
          <h3>Our Mission</h3>
          <p>
            To provide instructional, research, and public service programmes
            appropriate to a university of high standing that guarantees
            academic excellence and to operate a strong and virile distance
            learning component that ensures equal educational access to a large
            constituency.
          </p>
          <p className="note">
            More so, in order to fulfil the mission of the University the
            objectives of the University of Abuja have been clearly spelt out in
            section 1(3) of its law [University of Abuja Act - 106(1992) cap U2
            LFN (2004)].
          </p>
        </div>
      </section>

      <section className="training-highlights">
        <h2>Key Highlights</h2>
        <ul>
          <li>
            How to use social media to reach local, national and international
            audiences
          </li>
          <li>
            How to set up and market events, using online tools, so you no
            longer depend
          </li>
          <li>
            How to create and run online shows, adapt your performance
            techniques
          </li>
          <li>
            Mentoring, troubleshooting, and post-training support from Jason
          </li>
          <li>
            How to use social media to reach local, national and international
            audiences
          </li>
          <li>How to set up and market events, using online tools</li>
          <li>
            Adapt your performance techniques and manage your audience
            throughout
          </li>
        </ul>
      </section>

      <section className="visits-share">
        <p>
          <strong>Visits:</strong> 37,307
        </p>
        <p>
          <strong>Share:</strong> 🔗 Facebook | 🐦 Twitter | 📸 Instagram
        </p>
      </section>

      {/* Footer */}
      <Footer />
    </>
  );
};

export default About;
