import React from 'react';
import './css/About.css';

const About = () => {
  return (
    <div className="about-page">
      <div className="about-header">
        <h1>About Us – <span className="logo-text">HotWheels</span></h1>
      </div>

      <div className="about-content">
        <section className="about-section">
          <p>
            At <strong>CarConnect</strong>, we've reimagined the used car marketplace by stripping away the complexities 
            and putting the power back in your hands. Born from the frustration of dealing with intermediaries, 
            hidden fees, and impersonal transactions, our platform is built on one simple principle: 
            <strong> cars should change hands directly between people</strong>, with trust and transparency at the heart of every deal.
          </p>
        </section>

        <section className="about-section">
          <div className="info-card">
            <img src="/images//img2.jpg" alt="Car" className="info-card-img" />
            <div className="info-card-text">
              <h3>Human-Centric Experience</h3>
              <p>
                Unlike traditional platforms cluttered with admin approvals, listing fees, or forced payment systems, 
                CarConnect offers a refreshingly <strong>straightforward, human-centric experience</strong>.
              </p>
            </div>
          </div>
        </section>

        <section className="about-section">
          <p>
            For buyers, CarConnect is a treasure trove of <strong>authentic, owner-listed vehicles</strong>. Every car comes with 
            transparent information—no inflated prices or scripted sales pitches. When you find a car you love, 
            <strong> reach out to the owner directly</strong> via phone or messaging to ask questions, negotiate, or schedule a 
            test drive. We encourage all transactions to happen offline, so you can inspect the car, discuss terms 
            face-to-face, and shake hands on a fair deal—<strong>just like you would in the real world</strong>.
          </p>
        </section>

        <section className="about-section">
          <h2>What truly sets us apart is what we <em>don't</em> do:</h2>
          <ul className="no-bullets">
            <li>• We <strong>don't</strong> act as middlemen or take a cut of your sale.</li>
            <li>• We <strong>don't</strong> force you into digital payments or escrow systems.</li>
            <li>• We <strong>don't</strong> gatekeep listings—every post goes live instantly.</li>
          </ul>
        </section>

        <section className="about-section">
          <div className="info-card">
            <img src="/images/img1.jpg" alt="Cars" className="info-card-img" />
            <div className="info-card-text">
              <h3>Transparent and Direct</h3>
              <p>
                Whether you're selling or buying, the entire process is designed to be <strong>simple, social, and satisfying</strong>.
              </p>
            </div>
          </div>
        </section>

        <section className="about-section">
          <p>
            This is a platform <strong>by car enthusiasts, for car enthusiasts</strong>, where the thrill of discovery and 
            the satisfaction of a good deal belong entirely to you. Whether you're saying goodbye to a faithful 
            ride or hunting for your next adventure on wheels, CarConnect keeps the process <strong>simple, social, 
            and satisfying</strong>.
          </p>
        </section>

        <div className="about-cta">
          <p><strong>Your car. Your deal. Your way.</strong></p>
          <p className="disclaimer">
            (Have questions about how the platform works? Our support team is happy to help—but the deals? 
            Those are 100% yours to make.)
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;