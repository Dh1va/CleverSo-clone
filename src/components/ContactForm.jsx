import React from 'react';
import '../CSS/ContactForm.css';

export default function ContactForm() {
  return (
    <section className="py-5 bg-black text-white" id="contact-form">
        <h2 className="display-3 display-md-1  fw-semibold text-center text-wrap">
            Let's Create Something
            </h2>
            <p className="text-center text-white fs-5 fs-sm-6  mb-4">
              We work with with you closely to ensure a client experience like no other.
            </p>
      
        <div className="row justify-content-center">
          <div className="col-lg-6 col-md-8">
            
            
            <form className='mt-5'>
              <div className="mb-3 w-75 mx-auto">
                <label htmlFor="fullName" className="form-label">Full Name*</label>
                <input type="text" className="form-control" id="fullName" required />
              </div>
              
              <div className="mb-3 w-75 mx-auto">
                <label htmlFor="email" className="form-label">Email Address*</label>
                <input type="email" className="form-control" id="email" required />
              </div>
              
              <div className="mb-5 w-75 mx-auto">
                <label htmlFor="phone" className="form-label">Contact Number*</label>
                <input type="tel" className="form-control" id="phone" required />
              </div>
              <div className="services-field position-relative border d-flex flex-column align-items-center py-4 text-center">
                    <span className="services-title position-absolute px-2 bg-black" style={{ top: '-12.8px' }}>
                        What services are interested in? <span className="text-white">*</span>
                    </span>

                    <div className="services-options text-center mt-2">
                        <label className="d-block mb-2">
                        <input type="radio" name="service" className="me-2" /> UI/UX
                        </label>
                        <label className="d-block mb-2">
                        <input type="radio" name="service" className="me-2" /> ERP DEVELOPMENT
                        </label>
                        <label className="d-block mb-2">
                        <input type="radio" name="service" className="me-2" /> SEO SERVICES
                        </label>
                        <label className="d-block mb-2">
                        <input type="radio" name="service" className="me-2" /> DIGITAL MARKETING
                        </label>
                        <label className="d-block mb-2">
                        <input type="radio" name="service" className="me-2" /> BRANDING
                        </label>
                    </div>
             </div>
             
                <div className="text-center mt-4 ">
                    <button type="submit" className="btn btn-secondary border-danger w-45 fs-3  mt-4 py-2 px-3">
                        Submit
                    </button>
               </div>

            


          </form>
            
            
          </div>
        </div>
     
    </section>
  );
}
