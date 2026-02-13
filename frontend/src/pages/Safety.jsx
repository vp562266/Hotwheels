import React from 'react';
import './css/Safety.css';

const SafetyTips = () => {
  return (
    <div className="safety-tips-page">
      <div className="safety-header">
        <h1>Safety Tips – <span className="logo-text">HotWheels</span></h1>
        <p className="header-subtext">Your guide to safer driving and vehicle transactions</p>
      </div>

      <div className="safety-content">
        <section className="safety-intro">
          <p>
            At <strong>HotWheels</strong>, your safety is our top priority. Whether you're test driving a vehicle, 
            meeting with a buyer/seller, or hitting the road, these tips will help ensure 
            every experience is safe and secure.
          </p>
        </section>

        <div className="safety-grid">
          {/* Safety Tip 1 */}
          <div className="safety-card">
            <div className="safety-card-img-container">
              <img src="/images/saf_1.jpg" alt="Road Safety" className="safety-card-img" />
            </div>
            <div className="safety-card-content">
              <h3>1. Road Safety Essentials</h3>
              <ul>
                <li>Always wear your seatbelt and ensure all passengers do too</li>
                <li>Maintain safe following distances (3-second rule minimum)</li>
                <li>Regularly check and maintain tire pressure and tread depth</li>
                <li>Never drive under the influence of alcohol or drugs</li>
                <li>Take breaks every 2 hours on long trips to avoid fatigue</li>
              </ul>
            </div>
          </div>

          {/* Safety Tip 2 */}
          <div className="safety-card">
            <div className="safety-card-content">
              <h3>2. Vehicle Inspection Safety</h3>
              <ul>
                <li>Meet in well-lit public places for test drives</li>
                <li>Bring a friend or family member when meeting strangers</li>
                <li>Verify vehicle documents match the seller's identity</li>
                <li>Check for recall notices on the vehicle</li>
                <li>Always test drive during daylight hours first</li>
              </ul>
            </div>
            <div className="safety-card-img-container">
              <img src="/images/saf_2.jpg" alt="Vehicle Inspection" className="safety-card-img" />
            </div>
          </div>

          {/* Safety Tip 3 */}
          <div className="safety-card">
            <div className="safety-card-img-container">
              <img src="/images/saf_3.jpg" alt="Child Safety" className="safety-card-img" />
            </div>
            <div className="safety-card-content">
              <h3>3. Child & Passenger Safety</h3>
              <ul>
                <li>Use age-appropriate car seats and booster seats</li>
                <li>Ensure children are seated away from active airbags</li>
                <li>Never leave children or pets unattended in vehicles</li>
                <li>Teach children about safe behaviors around cars</li>
                <li>Use child safety locks when transporting young children</li>
              </ul>
            </div>
          </div>

          {/* Safety Tip 4 */}
          <div className="safety-card">
            <div className="safety-card-content">
              <h3>4. Transaction Safety</h3>
              <ul>
                <li>Never share sensitive personal or financial information</li>
                <li>Use secure payment methods for deposits</li>
                <li>Complete final transactions at your bank or DMV</li>
                <li>Verify funds before transferring ownership</li>
                <li>Trust your instincts - if something feels wrong, walk away</li>
              </ul>
            </div>
            <div className="safety-card-img-container">
              <img src="/images/saf_4.jpg" alt="Transaction Safety" className="safety-card-img" />
            </div>
          </div>

          {/* Safety Tip 5 */}
          <div className="safety-card">
            <div className="safety-card-img-container">
              <img src="/images/saf_5.jpg" alt="Emergency Preparedness" className="safety-card-img" />
            </div>
            <div className="safety-card-content">
              <h3>5. Emergency Preparedness</h3>
              <ul>
                <li>Keep an emergency kit in your vehicle</li>
                <li>Know how to use your spare tire and jack</li>
                <li>Save emergency contacts in your phone</li>
                <li>Learn basic first aid and CPR</li>
                <li>Have roadside assistance information handy</li>
              </ul>
            </div>
          </div>

          {/* Safety Tip 6 */}
          <div className="safety-card">
            <div className="safety-card-content">
                <h3>6. Night Driving Safety</h3>
                <ul>
                <li>Ensure all lights are working properly before night driving</li>
                <li>Reduce speed and increase following distance at night</li>
                <li>Use high beams responsibly in rural areas</li>
                <li>Avoid looking directly at oncoming headlights</li>
                <li>Be extra cautious for pedestrians and wildlife</li>
                <li>Take regular breaks to combat fatigue on long night drives</li>
                </ul>
            </div>
            <div className="safety-card-img-container">
                <img src="/images/saf_6.jpg" alt="Night Driving Safety" className="safety-card-img" />
            </div>
          </div>

            {/* Safety Tip 7 */}
          <div className="safety-card">
            <div className="safety-card-img-container">
                <img src="/images/saf_7.jpg" alt="Severe Weather Safety" className="safety-card-img" />
            </div>
            <div className="safety-card-content">
                <h3>7. Severe Weather Safety</h3>
                <ul>
                <li>Check weather forecasts before long trips</li>
                <li>Reduce speed by 30-50% in rain, snow, or ice</li>
                <li>Double following distance in poor conditions</li>
                <li>Know how to handle skids (steer into the skid)</li>
                <li>Keep emergency supplies for winter driving</li>
                <li>Avoid flooded roads (just 12 inches of water can float most cars)</li>
                </ul>
            </div>
          </div>
        </div>

        <section className="safety-closing">
          <h2>Remember: Safety First!</h2>
          <p>
            These tips are provided as general guidance. Always follow local laws and regulations, 
            and consult with safety professionals for specific concerns. Your well-being is more 
            important than any vehicle transaction.
          </p>
          <div className="safety-cta">
            <p>Drive safe, stay alert, and enjoy the journey!</p>
          </div>
        </section>
      </div>
    </div>
  );
};

export default SafetyTips;