import React from 'react'
import '../css/Medicine.css'
import { Link } from 'react-router-dom';
function Medicine() {
  return (
    <div className="main">
      <div className="imageinfo-container">
        <img src="/images/Medicine.png" alt="Doctor Banner" className="imageinfo" />
      </div>
      <div className="medContainer">
        <div className="luba">
          <div className="m">
            <h2 className="medicine-title">About Our Free Medicine Program</h2>
            <hr className="lka" />
            <p>Our Free Medicines Program is designed to help patients who cannot afford essential medications. We partner with pharmaceutical companies, government agencies, and non-profit organizations to provide life-saving medications to those in financial need.

            </p>
          </div>

          <div className="m">
            <h2 className="medicine-title">Eligibility Criteria</h2>
            <hr className="lka" />
            <p>To qualify for our Free Medicines Program, patients must meet the following criteria:

              <ul>
                <li>Be a resident of the area served by our hospital</li>
                <li>Provide proof of income or financial need</li>
                <li>Have a valid prescription from a licensed healthcare provider</li>
              </ul>
            </p>
          </div>
          <div className="m">
            <h2 className="medicine-title">Application process</h2>
            <hr className="lka" />
            <p>To apply for our Free Medicines Program, please follow these steps:

              <ol>
                <li>Complete the application form available at our hospital or on our website.</li>
                <li>Gather the required documents, including proof of income, residency, and a valid prescription.</li>
                <li>Submit your application and documents to our patient services department.</li>
              </ol>
            </p>
          </div>
          <div className="mediciness">
            <div className="meda">
              <h2 className='medicine-title1'>Commonly Available Medicines</h2>
              <hr className="lkaa" />
              <ol className="details">
                <li>Antibiotics (Amoxicillin, Ciprofloxacin)</li>
                <li>Antihypertensives (Lisinopril, Amlodipine)</li>
                <li>Diabetes medications (Metformin, Insulin)</li>
                <li>Asthma inhalers (Albuterol)</li>
                <li>Antidepressants (Fluoxetine, Sertraline)</li>
                <li>Pain relievers (Ibuprofen, Acetaminophen)</li>
                <li>Cholesterol medications (Atorvastatin)</li>
              </ol>
              <p>   &nbsp;  &nbsp;&nbsp;&nbsp; Availability may vary. Contact us for current stock.</p>
            </div>
            <div className="meda2">
              <h2 className="medicine-title1">Support Our Program</h2>
              <hr className="lkaa" />
              <p>  &nbsp;  &nbsp;&nbsp;&nbsp; &nbsp;  &nbsp;&nbsp;&nbsp;Your contributions help us provide free medications <br />  &nbsp;  &nbsp;&nbsp;&nbsp; &nbsp;  &nbsp;&nbsp;&nbsp;to those in need. Consider donating today!</p>
              <button type="button" class="btn btn-success1">Donate Now </button>
            </div>
          </div>
        </div>


      </div>
      <div className="medTable">
        <h2 className="med-tile">Current Medicine Availability</h2>
        <hr className="bt" />
        <div className="table-responsive1">
          <table className="table">
            <thead className="row1">
              <tr >
                <th>Medicine Name</th>
                <th>Dosage</th>
                <th>Available Stock</th>
                <th>Expiration Date</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Amaxcel</td>
                <td>500mg Capsule</td>
                <td>100</td>
                <td>12/2030</td>
              </tr>
              <tr>
                <td>Ciproxin</td>
                <td>250mg Tablet</td>
                <td>50</td>
                <td>08/2025</td>
              </tr>
              <tr>
                <td>Amoxicillin</td>
                <td>500mg Capsule</td>
                <td>200</td>
                <td>12/2024</td>
              </tr>
              <tr>
                <td>Albuterol</td>
                <td>90mcg Inhaler</td>
                <td>75</td>
                <td>06/2026</td>
              </tr>
              <tr>
                <td>Fluoxetine</td>
                <td>20mg Capsule</td>
                <td>150</td>
                <td>11/2025</td>
              </tr>
              <tr>
                <td>Ibuprofen</td>
                <td>200mg Tablet</td>
                <td>300</td>
                <td>09/2024</td>
              </tr>
              <tr>
                <td>Atorvastatin</td>
                <td>10mg Tablet</td>
                <td>80</td>
                <td>03/2026</td>
              </tr>
              <tr>
                <td>flygyl</td>
                <td>100mg tablet</td>
                <td>500</td>
                <td>12/2040</td>

              </tr>
              <tr>
                <td>Broufen</td>
                <td>110ml daily</td>
                <td>200</td>
                <td>12/2025</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      <div className="testimonial">
        <h2 className="med-tile">Pateint Testimonial</h2>
        <hr className="bt" />
        <div className="monal">
          <div className="k1">
            <p>"Thanks to the Free Medicines Program, I was able to get my diabetes medication without worrying about the cost. It has changed my life!"</p>
            <span><i>~Sulaiman k.</i></span>
          </div>
          <div className="k1">
            <p>"I can't express how grateful I am for this program. The staff was so helpful, and I received my medications quickly!"</p>
            <span><i>~Saud j.</i></span>
          </div>
          <div className="k1">
            <p>"This program is a lifesaver for people like me who struggle to afford necessary medications. Thank you for your support!"</p>
            <span><i>~imran k.</i></span>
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

export default Medicine
