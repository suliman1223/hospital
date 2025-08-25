import React from 'react'
import '../css/Welfare.css'
import { Link } from 'react-router-dom'
function Welfare() {
  return (
    <div className="main">
      <div className="imageinfo-container11">
        <img src="/images/poor.png" alt="Doctor Banner" className="imageinfo11" />
      </div>
      <div className="newdiv">
        <h2 className="newdiv-title">Various Foundations</h2>
        <hr className='newdiv-hr' />
        <p className="kk">There are several Foundations Wroking now in pakistan some of thses foundations are :</p>
        <div className="al">
          <div className="imk">
            <img src="/images/foundation1.png" alt="Alkhidmat trust" className="foundation-image" />
            <h3 className="foundation-name">Alkhidmat Trust</h3>
            <hr className="foundation-hr" />
            <p className="foundation-description">Alkhidmat Trust is a non-profit organization   that provides various social services.</p>
            <div className="btons">
            <Link to="https://alkhidmat.org/donate">  <button className="donate-button">Donate now</button></Link>
            </div>
          </div>

          <div className="imk">
            <img src="/images/foundation2.png" alt="Fixit Welfare" className="foundation-image" />
            <h3 className="foundation-name">Fixit Home Trust</h3>
            <hr className="foundation-hr" />
            <p className="foundation-description">Fixit Welfare is a charitable organization that provides food, shelter, and education to the underprivileged.</p>
            <div className="btons">
              <button className="donate-button">Donate now</button>
            </div>
          </div>


        </div>
        <div className="lp">
          <div className="imk1">
            <img src="/images/foundation3.png" alt="Fixit Welfare" className="foundation-image1" />
            <h3 className="foundation-name11">Khudaikhidmatgar trust</h3>
            <hr className="foundation-hr1" />
            <p className="foundation-description1">Khudai khidmatgar Welfare is a charitable organization that provides food, shelter, and education to the underprivileged.</p>
            <div className="btons">
              <button className="donate-button">Donate now</button>
            </div>
          </div>

          <div className="imk1">
            <img src="/images/foundation4.png" alt="Fixit Welfare" className="foundation-image1" />
            <h3 className="foundation-name1">Edhi Foundation</h3>
            <hr className="foundation-hr1" />
            <p className="foundation-description1">Edhi foundation Welfare is a charitable organization that provides food, shelter, and education to the underprivileged.</p>
            <div className="btons">
              <button className="donate-button">Donate now</button>
            </div>
          </div>
        </div>
      </div>
      <div className="servac">
        <div className="kaka">
        <h2 className="servac-title">Our Services</h2>
        <hr className="servac-hr" />
        <p className="servac-description">Find free food, shelter and essential resources for those in need</p>
  </div>
        <div className="legacy">
          <div className="foodservices">
            <img src="/images/Red1.png" alt="Food Assistance" className='foundation-image11' />
            <h2 className="foodl">Food Assistance</h2>
            <hr className="food-hr" />
            <p>providing free meals and groceries to those in need and in emrgency situations.</p>
          </div>

          <div className="foodservices">
            <img src="/images/red2.png" alt="Food Assistance" className='foundation-image11' />
            <h2 className="foodl">Shelter Assistance</h2>
            <hr className="food-hr" />
            <p>providing free shelters and homes to those in need and in emrgency situations.</p>
          </div>
          <div className="foodservices">
            <img src="/images/red4.png" alt="Food Assistance" className='foundation-image11' />
            <h2 className="foodl">Education  Assistance</h2>
            <hr className="food-hr" />
            <p>providing free education and resources to those in need and in emergency situations.</p>
          </div>
          <div className="foodservices">
            <img src="/images/red3.png" alt="Food Assistance" className='foundation-image11' />
            <h2 className="foodl">Rescuing Assistance</h2>
            <hr className="food-hr" />
            <p>Rescuing people  and homes to those in need and in emrgency situations.</p>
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

export default Welfare
