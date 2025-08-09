import React from 'react';
import '../CSS/HeroSection.css';
import client1 from '../assets/images/cs-client-logo-01.svg';
import client2 from '../assets/images/cs-client-logo-02.svg';
import client3 from '../assets/images/cs-client-logo-03.svg';
import client4 from '../assets/images/cs-client-logo-04.svg';
import client5 from '../assets/images/cs-client-logo-05.svg';
import client6 from '../assets/images/cs-client-logo-06.svg';
import client7 from '../assets/images/cs-client-logo-07.svg';
import client8 from '../assets/images/cs-client-logo-08-1.svg';
import client9 from '../assets/images/cs-client-logo-09.svg';









export default function HeroSection() {
  return (
    <section className="hero-section d-flex align-items-center text-center">
      <div className="container">
        <h1 className="display-2 fw-bold mb-3 hero-heading">Best Digital Marketing
          <span className='mt-2 d-block'>Company</span>
          <span className="city">in Coimbatore</span>
        </h1>

        <p className="hero-subtext ">
           As a full-service based digital marketing company in Coimbatore, we offer end-to-end digital marketing services including SEO, Google Ads, Social Media Marketing, and more. Our marketing agency in Coimbatore delivers measurable results. And our Web design & Development service in Coimbatore gives you the SEO & Mobile responsive friendly websites.
        </p>
  
        <a href="#contact" className="btn start-project-btn ms-lg-3 mt-4">
          Request an estimation <span className="arrow">→</span>
        </a>

        <div className="container text-center mt-5">
          <h5 className="hero-subtext text-center mb-4">Trusted by enterprises all over the world</h5>

          <div className="container py-2">
            <div className="row justify-content-center text-center gx-4 gy-4">
              {/* First Row - 5 Logos */}
              <div className="col-4 col-sm-2">
                <img src={client1} alt="Client 1" className="img-fluid logo-fixed" />
              </div>
              <div className="col-4 col-sm-2">
                <img src={client2} alt="Client 2" className="img-fluid logo-fixed" />
              </div>
              <div className="col-4 col-sm-2">
                <img src={client3} alt="Client 3" className="img-fluid logo-fixed" />
              </div>
              <div className="col-4 col-sm-2">
                <img src={client4} alt="Client 4" className="img-fluid logo-fixed" />
              </div>
              <div className="col-4 col-sm-2">
                <img src={client5} alt="Client 5" className="img-fluid logo-fixed" />
              </div>

              {/* Second Row - 4 Logos */}
              <div className="col-4 col-sm-2 offset-sm-1">
                <img src={client6} alt="Client 6" className="img-fluid logo-fixed" />
              </div>
              <div className="col-4 col-sm-2">
                <img src={client7} alt="Client 7" className="img-fluid logo-fixed" />
              </div>
              <div className="col-4 col-sm-2">
                <img src={client8} alt="Client 8" className="img-fluid logo-fixed" />
              </div>
              <div className="col-4 col-sm-2">
                <img src={client9} alt="Client 9" className="img-fluid logo-fixed" />
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
