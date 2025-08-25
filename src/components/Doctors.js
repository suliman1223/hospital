import React from 'react'
import '../css/Doctors.css'
import { Link } from 'react-router-dom';
function Doctors() {
  return (
    <div className="main">
      <div className="imageinfo-container">
        <img src="/images/DoctorBanner.png" alt="Doctor Banner" className="imageinfo" />
      </div>
      <div className="writees">
        <h1 className="doctor-title">Find Qualified Doctors</h1>
        <hr className="hre" />
        <p className="doctor-description">Book your appointment with our qualified doctors.</p>
      </div>
      <div className="doctors">
        <div className="department-list">
          <div className="department-item">
            <img src="/images/doctor2.png" className="cardiacimage" alt="" />
            <h3>DR.SANA</h3>
            <hr className="gk" />
            <h5>Cardio Specialist</h5>
            <p>Done mbbs from china and have cardio <br /> from america.</p>

          </div>
          <div className="department-item">
            <img src="/images/Doctor3.png" className="cardiacimage" alt="" />
            <h3>DR.Ahmed</h3>
            <hr className="gk" />
            <h5>Surgery Specialist</h5>
            <p>Done mbbs from pakistan and have <br /> surgery  from america.</p>

          </div>
          <div className="department-item">
            <img src="/images/doctor4.png" className="cardiacimage" alt="" />
            <h3>DR.Abdullah</h3>
            <hr className="gk" />
            <h5>Kidney Specialist</h5>
            <p>Done mbbs from KabirMedical College  <br /> and have surgery  from america.</p>

          </div>
          <br />
          <div className="department-item">
            <img src="/images/doctor5.png" className="cardiacimage" alt="" />
            <h3>DR.Mariam</h3>
            <hr className="gk" />
            <h5>Gyene Specialist</h5>
            <p>Done mbbs from turkey and have <br /> gynecology  from america.</p>

          </div>
          <div className="department-item">
            <img src="/images/doctor6.png" className="cardiacimage" alt="" />
            <h3>DR.Alisha</h3>
            <hr className="gk" />
            <h5>Pediatric surgeon</h5>
            <p>Done mbbs from england and have <br /> surgery  from iran.</p>

          </div>
          <div className="department-item11">
            <img src="/images/doctor7.png" className="cardiacimage" alt="" />
            <h3>DR.Sania</h3>
            <hr className="gk" />
            <h5>Dentist</h5>
            <p>Done mbbs from Australia and have <br /> surgery  from america.</p>

          </div>
        </div>
      </div>
      <div className="searches">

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

export default Doctors
