import React from 'react'
import '../css/FirstAid.css'
import '../css/BloodGroup.css'
import { Link } from 'react-router-dom';
function BloodGroup() {
  return (
    <div className="main">
      <div className="imageinfo-container">
        <img src="/images/BloodGroup.png" alt="FirstAid tool Box" className="imageinfo" />
      </div>
      <div className="writings1">
        <div className="write1">
          <h1 className="blood-group-title">Blood groups Types Compatibility</h1>
          <hr className="divider" />
          <p> Blood types are classified according to the presence or absence of certain antigens on the surface of red blood cells. <br /> There are four main blood groups: A, B, AB, and O. Each group can be either RhD positive or RhD negative, which <br />means your blood group can be one of eight types. <br />
            Knowing your blood type is important when receiving blood transfusions or donating blood. Compatibility between <br /> donor and recipient blood types ensures safety and effectiveness of transfusions.</p>
        </div>
      </div>
      <div className="bloodtable">
        <h1 className="blood-group-title">Blood Group Compatibility Chart</h1>
        <hr className="divider1" />
        <div className="table-responsive">
          <table className="table">
            <thead className="row1">
              <tr >
                <th>Blood Type</th>
                <th>Can Donate To</th>
                <th>Can Receive From</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>A+</td>
                <td>A+, AB+</td>
                <td>A+, A-, O+, O-</td>
              </tr>
              <tr>
                <td>A-</td>
                <td>A+, A-, AB+, AB-</td>
                <td>A-, O-</td>
              </tr>
              <tr>
                <td>B+</td>
                <td>B+, AB+</td>
                <td>B+, B-, O+, O-</td>
              </tr>
              <tr>
                <td>B-</td>
                <td>B+, B-, AB+, AB-</td>
                <td>B-, O-</td>
              </tr>
              <tr>
                <td>AB+</td>
                <td>AB+</td>
                <td>All blood types</td>
              </tr>
              <tr>
                <td>AB-</td>
                <td>AB+, AB-</td>
                <td>A-, B-, AB-, O-</td>
              </tr>
              <tr>
                <td>O+</td>
                <td>O+, A+, B+, AB+</td>
                <td>O+, O-</td>
              </tr>
              <tr>
                <td>O-</td>
                <td>All blood types</td>
                <td>O-</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      <div className="others">
        <div className="div11">
          <div className="write1">
            <h2>Blood Donation Process</h2>
            <hr className="divider2" />
            <ol itemType='1'>
              <li><b>Registeration:</b> Provide a basic info and valid ID.</li>
              <li><b>HealthScreening:</b> Answer health history questions and receive a <br /> quick physical check, including blood pressure, pulse, and temperature.</li>
              <li><b>Donation: </b>The actual blood collection typically takes 8-10 minutes.</li>
              <li><b>Post Donation: </b>Enjoy refreshments and rest for 10-15 minutes to help <br />   your body recover.</li>
            </ol>
            <p>The total process takes approximately 45-60 minutes. <br /> Whole blood donations can be made every 56 days. <br /> Plasma and platelet donations have different intervals</p>
          </div>
          <div className="write2">
            <h2>Benifits of Blood Donations</h2>
            <hr className="divider2" />
            <ul>
              <li>Save lives os others and also your because it is impactful.</li>
              <li>Reduces excess iron in the body, which may lower the risk of <br /> heart disease.</li>
              <li>Burns approximately 650 calories per donation</li>
              <li>Fosters community and altruism by helping others in need.</li>

            </ul>
          </div>
        </div>
      </div>
      <div className="impact">
        <h1 className="h1k">Ready to Donate Blood</h1>
        <p className="pak">Your donation can save a life today. Find a blood drive near you, or schedule <br /> your appointment at our blood center.</p>
        <div className="btns1">
          <button className="btn btn-primary">Find a Blood Drive</button>
          <button className="btn btn-primary">Schedule Appointment</button>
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

export default BloodGroup
