import React from 'react'
import '../css/FirstAid.css'
import '../css/Home.css'
import { Link } from 'react-router-dom';
function FirstAid() {
  return (
    <div className="main">
      <div className="imageinfo-container">
        <img src="/images/Fisrt1.png" alt="FirstAid tool Box" className="imageinfo" />
        <div className="banner-overlay"></div>
        <div className="banner-content">
          <h1>First Aid Essentials</h1>
          <p>Be prepared for emergencies with the right tools and knowledge.And be compassionate</p>
          <div className="btns">
            <a href="https://www.medicinenet.com/27_items_in_a_first_aid_kit_and_their_uses/article.htm"><button className="btn btn-primary">Learn More</button></a>
            <button type="button" class="btn btn-outline-secondary">Call Emergency</button>
          </div>
        </div>

      </div>
      <div className="writings">
        <div className="div1">
          <div className="write1">
            <h2>Basic First Aid Procedures</h2>
            <hr className="divider" />
            <h2><i class="fa-solid fa-heart-pulse"></i> CPR (Cardiopulmonary Resuscitation)</h2>
            <hr className="divider" />
            <ol itemType='1'>
              <li>Check for responsiveness - tap the person's shoulder and shout "Are you okay?"</li>
              <li>If unresponsive, call emergency services immediately.</li>
              <li>Begin CPR if the person is not breathing.</li>
              <li>Continue CPR until help arrives or the person starts breathing.</li>
              <li>Use an AED if available and follow the prompts.</li>
              <li>Provide post-resuscitation care - once the person is breathing. </li>
            </ol>
            <a href="https://www.youtube.com/watch?v=CPR_video_link"><button type="button" class="btn btn-primary"> <i class="fa-solid fa-video"></i> Watch CPR video</button></a>
          </div>
          <div className="write2">
            <h2><i class="fa-solid fa-band-aid"></i> Wound Care</h2>
            <hr className="divider" />
            <ol itemType='1'>
              <li>Wash your hands thoroughly before providing care.</li>
              <li>Control bleeding by applying gentle pressure with a clean cloth.</li>
              <li>Clean the wound with mild soap and water.</li>
              <li>Apply an antibiotic ointment and cover with a sterile bandage.</li>
              <li>Monitor for signs of infection, such as redness or swelling.</li>
            </ol>
            <a href="https://www.youtube.com/watch?v=Wound_Care_video_link"><button type="button" class="btn btn-primary"> <i class="fa-solid fa-video"></i> Watch Wound Care video</button></a>
          </div>


        </div>
        <div className="div2">
          <div className="write3">
            <h2><i class="fa-solid fa-tint"></i> Bleeding Control</h2>
            <hr className="divider" />
            <ol itemType='1'>
              <li>Apply direct pressure to the wound with a clean cloth.</li>
              <li>Elevate the injured area above the heart if possible.</li>
              <li>Continue applying pressure until help arrives.</li>
              <li>If bleeding is severe, consider using a tourniquet.</li>
            </ol>
            <a href="https://www.youtube.com/watch?v=Bleeding_Control_video_link"><button type="button" class="btn btn-primary"> <i class="fa-solid fa-video"></i> Watch Bleeding Control video</button></a>
          </div>
          <div className="write4">
            <h2><i class="fa-solid fa-brain"></i> Shock Management</h2>
            <hr className="divider" />
            <ol itemType='1'>
              <li>Lay the person down and elevate their legs.</li>
              <li>Keep them warm and comfortable.</li>
              <li>Monitor their breathing and pulse.</li>
              <li>Do not give them anything to eat or drink.</li>
            </ol>
            <a href="https://www.youtube.com/watch?v=Shock_Management_video_link"><button type="button" class="btn btn-primary"> <i class="fa-solid fa-video"></i> Watch Shock Management video</button></a >
          </div>
        </div>
        <div className="div2">
          <div className="write3">
            <h2><i class="fa-solid fa-hand-dots"></i>Chocking Response</h2>
            <hr className="divider" />
            <ol itemType='1'>
              <li>Assess the situation and ensure the scene is safe.</li>
              <li>Encourage the person to cough if they can.</li>
              <li>If the person cannot cough, speak, or breathe, call for help.</li>
              <li>If bleeding is severe, consider using a tourniquet.</li>
            </ol>
            <a href="https://www.youtube.com/watch?v=Bleeding_Control_video_link"><button type="button" class="btn btn-primary"> <i class="fa-solid fa-video"></i> Watch Chocking Respnse Control video</button></a>
          </div>
          <div className="write4">
            <h2><i class="fa-solid fa-phone"></i> Emergency Contacts</h2>
            <hr className="divider" />
            <ol itemType='1'>
              <li><b>Ambulance:</b> 1122</li>
              <li><b>Police:</b> 15</li>
              <li><b>Fire Bridge:</b> 16</li>
              <li><b>Local Hospital:</b> +923469593507</li>
            </ol>
            <a href="https://www.google.com/maps/search/?api=1&query=Nearest+Hospital+Location"><button type="button" class="btn btn-primary"> <i class="fa-solid fa-map"></i> Location Of Nearest Hospital</button></a >
          </div>
        </div>


      </div>
      <div className="footer">
        <div className="items">
          <div className="logas">
            <img src="/images/HospitalLogo.png" alt="Hospital Logo" height={60} width={60} />
            <p>LifeLinkHealthHub is committed to providing <br /> quality healthcare services to our community with <br /> compassion and excellence. Our team of dedicated <br /> professionals works tirelessly to ensure you receive <br /> the best possible care.</p>
            <br />
            <div className="social-links">
              <Link to="https://www.facebook.com" aria-label="Facebook"><i className="fab fa-facebook-f"></i></Link>
              <Link to="#" aria-label="Twitter"><i className="fab fa-twitter"></i></Link>
              <Link to="#" aria-label="Instagram"><i className="fab fa-instagram"></i></Link>
              <Link to="#" aria-label="LinkedIn"><i className="fab fa-linkedin-in"></i></Link>
              <Link to="https://www.youtube.com/" aria-label="YouTube"><i className="fab fa-youtube"></i></Link>
            </div>

          </div>
          <div className="col-lg-2 col-md-6 mb-5">
            <div className="footer-links">
              <h5>Quick Links</h5>
              <ul>
                <li><Link to="/" className="j1">Home</Link></li>
                <li><Link to="/firstAid" className="j1">First Aid</Link></li>
                <li><Link to="/blood-groups" className="j1">Blood Groups</Link></li>
                <li><Link to="/medicine" className="j1">Medicines</Link></li>
                <li><Link to="/doctors" className="j1">Doctors</Link></li>
              </ul>
            </div>
          </div>

          <div className="col-lg-2 col-md-6 mb-5">
            <div className="footer-links">
              <h5>Services</h5>
              <ul className="bol">
                <li><Link to="/symptoms-checker" className="j1">SymptomsChecker</Link></li>
                <li><Link to="/contact" className="j1">Contact</Link></li>
                <li><Link to="/welfare" className="j1">Welfare Trust</Link></li>
                <li><Link to="#" className="j1">Services</Link></li>
                <li><Link to="#" className="j1">Physical Therapy</Link></li>
              </ul>
            </div>
          </div>

          <div className="col-lg-4 col-md-6 mb-5">
            <div className="footer-contact">
              <h5>Contact Us</h5>
              <p><i className="fas fa-map-marker-alt"></i> 123 Medical Center Drive, Health City, PK 12345</p>
              <p><i className="fas fa-phone"></i> +92 344 9864285</p>
              <p><i className="fas fa-envelope"></i> info@lifelinkhealthhub.com</p>
              <p><i className="fas fa-clock"></i> Open 24/7 for emergency services</p>
            </div>
          </div>
        </div>
        <hr className="jhol" />
        <div className="copyright">
          &copy; {new Date().getFullYear()} LifeLinkHealthHub. All rights reserved.
        </div>
      </div>
    </div>
  )
}

export default FirstAid
