import React from 'react'
import '../CSS/Footer.css'
import { FaCheckCircle, FaInstagram, FaLinkedin, FaTwitter } from 'react-icons/fa'
import logo from '../assets/images/logo.webp'

const Footer = () => {
  return (
    
    <div className='footer container bg-black py-5   '>
        <div className='d-flex align-items-center flex-column mb-5'>
            <h1 className="display-5 fw-bold mb-3  text-center text-white">Don’t settle for basic. <br />
                Your brand deserves more
            </h1>
            <div className='call-btn-wrapper mt-4'>
                <a href="#contact" className="call-btn text-black text-decoration-none fw-semibold rounded-3 ">
                        Book a call
                </a>
            </div>
            <div className="row mt-5 gy-3 gx-4 p-3 mb-5">
                <div className="col-12 col-md d-flex align-items-center ">
                    <FaCheckCircle size={20} color="green" />
                    <span className="ms-2 text-white fw-semibold no-wrap">Growth-Focused Strategies</span>
                </div>

                <div className="col-12 col-md d-flex align-items-center">
                    <FaCheckCircle size={20} color="green" />
                    <span className="ms-2 text-white fw-semibold">Personalized Support</span>
                </div>

                <div className="col-12 col-md d-flex align-items-center">
                    <FaCheckCircle size={20} color="green" />
                    <span className="ms-2 text-white fw-semibold no-wrap">Results that Drive Success</span>
                </div>
            </div>
        </div>
        
        <div className="row mt-5 p-5 justify-content-between">
            <div className='col-12 col-md-auto mb-5'>
                <div className="logo mb-4">
                    <img src={logo} alt="csi-logo" height={60}/>
                </div>
                <div className='mb-5'>
                    <h1 className='fs-2 fw-bold mb-3 text-white'>
                        <span className='mb-2 d-block subtext'>Got a project in mind?</span>
                        
                        <span> Book a call with us</span>
                    </h1>
                </div>
                <div>
                    <a href="#contact" className="book-btn text-black text-decoration-none fw-semibold rounded-3">
                        <span>Book a call</span>
                        <span className='ms-4'>→</span>
                   </a>
                </div>
            </div>
            <div className="col-12 col-md-auto">
                <div className='row g-5'>
                    <div className="col-6 text-white">
                        <div className='fs-4 fw-bold mb-4'>Important</div>
                        <div className='mb-3'>Our Works</div>
                        <div className='mb-3'>Services</div>
                        <div className='mb-3'>Reviews</div>
                    </div>
                    <div className="col-6 text-white">
                        <div className='fs-4 fw-bold mb-4'>Legal</div>
                        <div className='mb-3'>Contact Us</div>
                        <div className='mb-3 no-wrap'>Terms & Conditions</div>
                        <div className='mb-3'>Privacy Policy</div>
                        <div className='mb-3'>Terms of Use</div>
                        <div className='mb-3'>Privacy Policy</div>


                    </div>
                </div>
            </div>
        </div>
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-center">
            <div className="subtext mb-4">
                Copyright © 2024 – All rights reserved
            </div>
            <div className='d-flex gap-3'>
                <div
                    className="bg-white rounded-circle d-flex justify-content-center align-items-center"
                    style={{ width: "40px", height: "40px" }}
                    >
                    <span className="text-black fw-bold">
                        <FaTwitter size={20} />
                    </span>
                </div>
                <div
                    className="bg-white rounded-circle d-flex justify-content-center align-items-center"
                    style={{ width: "40px", height: "40px" }}
                    >
                    <span className="text-black fw-bold">
                        <FaInstagram size={20} />
                    </span>
                </div>
                <div
                    className="bg-white rounded-circle d-flex justify-content-center align-items-center"
                    style={{ width: "40px", height: "40px" }}
                    >
                    <span className="text-black fw-bold">
                        <FaLinkedin size={20} />
                    </span>
                </div>     

            </div>
            
        </div>




    </div>
  )
}

export default Footer