import React, { useEffect } from 'react'
import '../CSS/ServicesSection.css';

const ServicesSection = () => {
     
  return (
    <section className='d-flex align-items-center text-center my-5'>
        <div className="container">
            <h1 className="display-2 fw-bold mb-3 text-white">
               <span className='d-none d-md-inline fw-semibold'>
                    Digital Marketing & Web Design <br /> Services
                </span>
                <span className='d-inline d-md-none text-nowrap fs-5'>
                    Digital Marketing & Web Development Services
                </span>
           </h1>

            <p className='text-white service-subtext'>
                Along with digital marketing, we are also a top-rated web development company in Coimbatore, building fast, secure, and SEO friendly responsive websites. From custom business websites to eCommerce platforms, our web development services in Coimbatore help you establish a strong digital presence. We also provide website redesign, landing page optimization, and web application development, android app development, ensuring your brand looks professional and functions flawlessly across all devices.
            </p>

            <div className=" my-5 container-sm">
                <div className="row g-4">
                    <div className="col-md-6">
                        <div className="service-card seo-card text-white p-5 rounded-5 justify-content-end align-items-start">
                            <h3 className="display-4 fw-semibold mb-2">SEO Services</h3>
                            
                        </div>
                    </div>
                    <div className="col-md-6 ">
                        <div className="service-card web-card text-white p-5 rounded-5 justify-content-end align-items-start">
                            <h3 className="display-4 fw-semibold mb-2">Web Development</h3>
                            
                        </div>
                    </div>
                </div>
                <div className='row g-4 mt-5 text-white header'>
                        <div className="col-md-6">
                            <h3 className='fs-2'>What we do</h3>
                        </div>
                        <div className="col-md-6">
                            <p className='text-white fs-5 text-start'>
                                Our work reflects deep experience in marketing and digital marketing in Coimbatore, supported by real results and long-term growth. Explore our digital marketing website Coimbatore and discover why we are rated as the best digital marketing agency in Coimbatore by our clients.
                            </p>
                        </div>
                    </div>
            </div>
           



  
        </div>
    </section> 
  )
}

export default ServicesSection