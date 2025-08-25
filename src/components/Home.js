import React, { useState, useEffect } from 'react';
import '../css/Home.css'
import { Link } from 'react-router-dom';
function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const slides = [
    {
      background: "/images/banner1.jpg",
      title: "Every Life Matters",
      description: "Providing quality healthcare services for you and your family with compassion and excellence.",
      buttons: [
        { text: "Our Services", link: "#services", className: "btn btn-primary me-3" },
        { text: "Contact Us", link: "contact", className: "btn btn-outline-white" }
      ]
    },
    {
      background: "/images/banner2.jpg",
      title: "Advanced Medical Care",
      description: "State-of-the-art facilities with compassionate professionals dedicated to your health.",
      buttons: [
        { text: "Meet Our Doctors", link: "Doctors", className: "btn btn-primary me-3" },
        { text: "Call Now", link: "tel:+923469593507", className: "btn btn-outline-white", icon: "fas fa-phone me-2" }
      ]
    },
    {
      background: "/images/banner3.jpg",
      title: "24/7 Emergency Services",
      description: "Always here when you need us most with immediate medical attention.",
      buttons: [
        { text: "Emergency Call", link: "tel:+923469593507", className: "btn btn-primary me-3", icon: "fas fa-phone me-2" },
        { text: "First Aid Guide", link: "firstAid", className: "btn btn-outline-white" }
      ]
    }
  ];
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [slides.length]);

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const goToPrevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToNextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  return (
    <div className="mainconatiner">
      <section className="hero">
        <div className="hero-slider">
          {slides.map((slide, index) => (
            <div
              key={index}
              className={`hero-slide ${index === currentSlide ? 'active' : ''}`}
              style={{ backgroundImage: `url(${slide.background})` }}
            >
              <div className="container">
                <div className="hero-content">
                  <h1 className="animate__animated animate__fadeInUp">{slide.title}</h1>
                  <p className="animate__animated animate__fadeInUp animate__delay-1s">{slide.description}</p>
                  <div className="animate__animated animate__fadeInUp animate__delay-2s">
                    {slide.buttons.map((button, btnIndex) => (
                      <Link
                        key={btnIndex}
                        to={button.link}
                        className={button.className}
                      >
                        {button.icon && <i className={button.icon}></i>}
                        {button.text}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Slider Controls */}
        <div className="slider-controls">
          <button className="slider-prev" aria-label="Previous slide" onClick={goToPrevSlide}>
            <i className="fas fa-chevron-left"></i>
          </button>
          <div className="slider-dots" role="tablist" aria-label="Slide dots">
            {slides.map((_, index) => (
              <span
                key={index}
                className={`dot ${index === currentSlide ? 'active' : ''}`}
                role="tab"
                tabIndex="0"
                aria-selected={index === currentSlide}
                aria-controls={`slide${index + 1}`}
                onClick={() => goToSlide(index)}
              ></span>
            ))}
          </div>
          <button className="slider-next" aria-label="Next slide" onClick={goToNextSlide}>
            <i className="fas fa-chevron-right"></i>
          </button>
        </div>
      </section>
      <div className="services" id="#services">
        <h1 className="heading">Our Services</h1>
        <hr className="sk" />
        <p className="paragraph">We offer a wide range of medical services to cater to your health needs.</p>
        <div className="boxes">
          <div className="box1">
            <i className="fa-solid fa-hospital"></i>
            <div className="h3"><h3>Hospital</h3></div>
            <hr className="nk" />
            <p>Hospital first priority is to keep care of their pateint by providing you safe, hygenic and healthy environment.</p>
            <button type="button" class="btn btn-primary">Apply for Bed</button>

          </div>
          <div className="box1">
            <i className="fa-solid fa-heart-pulse"></i>
            <h3 className="h3">Cardiology</h3>
            <hr className="nk" />
            <p>Doctor first priority is there pateints if you have any heart realted probelm try to reach out cardiologist.</p>
            <Link to="/doctors">
              <button type="button" class="btn btn-primary">Looking for Cardiologist</button>
            </Link>

          </div>
          <div className="box1">
            <i className="fa-solid fa-user"></i>
            <h3 className="h3">Pediatrics</h3>
            <hr className="nk" />
            <p>If your child is feeling fever and other related symptoms, it's important to consult a pediatrician.</p>
           <Link to="/doctors">
              <button type="button" class="btn btn-primary">LOOKING FOR PEDIATRIST</button>
            </Link>
          </div>
          <div className="box1">
            <i className="fa-solid fa-bed-pulse"></i>
            <h3 className="h3">Gynecology</h3>
            <hr className="nk" />
            <p>If you have any concerns related to women's health, it's important to consult a gynecologist.</p>
           <Link to="/doctors">
              <button type="button" class="btn btn-primary">Looking for Gynecologist</button>
            </Link>
          </div>
          <div className="box1">
            <i className="fa-solid fa-syringe"></i>
            <h3 className="h3">Vaccination</h3>
            <hr className="nk" />
            <p>If you have any questions or concerns about vaccinations, please consult our healthcare professionals.</p>
            <button type="button" class="btn btn-primary">Vaccinate yourself</button>
          </div>
          <div className="box1">
            <i className="fa-solid fa-notes-medical"></i>
            <h3 className="h3">Medical Reports</h3>
            <hr className="nk" />
            <p>collect your medical reports easily and securely, Always try to access it directly from hospital Desk.</p>
            <button type="button" class="btn btn-primary">Medical Reports</button>
          </div>
        </div>

      </div>
      <div className="Imagination">
        <div className="img">
          <img src="/images/doc.png" alt="Doctor" className="doctor-image" />
          <div className="writes">
            <h1 className="welcome-title">Welcome to <br /> LifeLinkHealthHub</h1>
            <hr className="dk" />
            <h3>Best Care For Your Good Health</h3>
            <hr className="dk" />
            <p className="paragraph1">Your health is our priority. We provide comprehensive medical services to ensure your well-being. <br />Our team of dedicated professionals works tirelessly to ensure you   receive the best  ,<br />possible care. </p>
            <div className="list">
              <ul>
                <li>✔️ 24/7 Availability</li>
                <li>✔️ Expert Doctoresse</li>
                <li>✔️Advanced Technolog</li>
                <li>✔️ Patient-Centric Care</li>
                <li>✔️ Comprehensive Services</li>
                <li>✔️ State-of-the-Art Facilities</li>
                <li>✔️ Personalized Treatment Plans </li>
              </ul>
            </div>
            <div className="btn3"><button type="button" class="btn btn-primary">Learn More About US</button></div>

          </div>

        </div>
      </div>
      <div className="departments">
        <h1 className="heading">Our Departments</h1>
        <hr className="sk" />
        <p className="paragraph">We offer a wide range of medical services to cater to your health needs.</p>

        <div className="department-list">
          <div className="department-item">
            <img src="/images/2.png" className="cardiacimage" alt="" />
            <h3>Cardiology</h3>
            <hr className="gk" />
            <p>Heart-related issues and treatments normally <br /> like cardioVascular disease heartbeat-problem <br /> blockage etc all are possible here.</p>
            <a href="https://www.mayoclinic.org/diseases-conditions/heart-disease/diagnosis-treatment/drc-20353124" className="learn-more">Learn More  ➤</a>
          </div>
          <div className="department-item">
            <img src="/images/3.png" className="cardiacimage" alt="" />
            <h3>Dentistry</h3>
            <hr className="gk" />
            <p>Teeth-related issues and treatments normally <br /> like  disease heartbeat-problem <br /> blockage etc all are possible here.</p>
            <a href="https://www.aaosh.org/connect/15-health-issues-caused-by-poor-oral-health" className="learn-more">Learn More  ➤</a>
          </div>
          <div className="department-item">
            <img src="/images/1.png" className="cardiacimage" alt="" />
            <h3>Optics</h3>
            <hr className="gk" />
            <p>Eye-related issues and treatments normally <br /> like cardioVascular disease heartbeat-problem <br /> blockage etc all are possible here.</p>
            <a href="https://www.webmd.com/eye-health/common-eye-problems" className="learn-more">Learn More  ➤</a>
          </div>
          <div className="department-item">
            <img src="/images/6.png" className="cardiacimage" alt="" />
            <h3>Surgerical Operations</h3>
            <hr className="gk" />
            <p>Surgeries-related issues and treatments normally <br /> like cardioVascular disease heartbeat-problem <br /> blockage etc all are possible here.</p>
            <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4718372/" className="learn-more">Learn More  ➤</a>
          </div>
          <div className="department-item">
            <img src="/images/4.png" className="cardiacimage" alt="" />
            <h3>Dispensary</h3>
            <hr className="gk" />
            <p>Local fever etc-related issues and treatments<br /> normally  like cardioVascular disease heartbeat <br />problem  blockage etc all are possible here.</p>
            <a href="https://www.slideshare.net/slideshow/introduction-to-dispensing-and-medication-counseling-71159625/71159625" className="learn-more">Learn More  ➤</a>
          </div>
          <div className="department-item">
            <img src="/images/5.png" className="cardiacimage" alt="" />
            <h3>Facial Surgeries</h3>
            <hr className="gk" />
            <p>Heart-related issues and treatments normally <br /> like cardioVascular disease heartbeat-problem <br /> blockage etc all are possible here.</p>
            <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7759431/" className="learn-more">Learn More  ➤</a>
          </div>
        </div>
      </div>
      <section className="emergency-contact">
        <div className="container1">
          <div className="row">
            <div className="col-lg-6 mb-4">
              <div className="emergency-card">
                <h3>For Any Emergency Contact</h3>
                <hr className="bx" />
                <p className="fouji">Our emergency team is available 24/7 to provide immediate medical attention when you need it most.</p>
                <Link to="tel:+923449864285" className="btn"><i className="fas fa-phone me-2"></i>+92 3469593507</Link>
              </div>
            </div>

            <div className="col-lg-6 mb-4">
              <div className="emergency-card">
                <h3>Make an Online Appointment</h3>
                <hr className="bx" />
                <p className="fouji">Schedule your visit with our specialists conveniently through our online booking system.</p>
                <Link to="/doctors" className="btn"><i className="fas fa-calendar-check me-2"></i>Book Appointment</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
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

export default Home
