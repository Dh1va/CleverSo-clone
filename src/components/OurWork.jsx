import React from "react";
import "../CSS/OurWork.css";
import work1 from "../assets/images/work1.webp";
import work2 from "../assets/images/work2.webp";
import work3 from "../assets/images/work3.webp";
import work4 from "../assets/images/work4.webp";
import work5 from "../assets/images/work5.webp";
import work6 from "../assets/images/work6.webp";
import { FaArrowUp } from "react-icons/fa";

export default function OurWork() {
    const works = [
  { image: work3, name: 'Pioneer primera', link: 'https://www.pioneerprimera.com/' },
  { image: work4, name: 'Good2by', link: 'https://good2by.com/' },
  { image: work5, name: 'British Swim School', link: 'https://britishswimschool.com/toronto-east/' },
  { image: work6, name: 'Golisoda2u', link: 'https://www.golisoda2u.com/' },
];
  return (
    <section className="py-5 bg-black text-white" id="our-work">
      <div className="container">
        <h2 className="text-start mb-4 d-inline">Featured work</h2>
        <span className=" ms-5 subtext">(+100 Projects)</span>
      </div>

        {/* First Row - 2 Large Cards */}
        <div className="row  mt-4">
          <div className="col-md-6 large-card p-4 d-flex flex-column">
            
              <div className="work-img">
                <img src={work1} alt="Work 1" className="img-fluid" />
              </div>
              <div className="d-flex justify-content-between align-items-center mt-2 p-3">
                    <h6 className="d-inline-block">E-COMMERCE</h6>
                    <div className="d-inline-block"><FaArrowUp size={20} color="white"  /></div>    
              </div>
              <div className="mt-5 p-3 mt-auto">
                <h1 ><a className="text-decoration-none text-white text-uppercase cursor-pointer" href="https://zimsonwatches.com/" target="_blank" rel="noopener">Zimson Watches <sup className="count">('24)</sup> </a></h1>
                <div className="subtext mt-3">
                    Zimson Watches is an e-commerce online store dedicated to luxury watch sales. Built on the Shopify platform, the website was designed to provide a seamless and elegant shopping experience, allowing customers to explore and purchase high-end timepieces easily. By focusing on user experience and sophisticated design
                </div>
              </div>
            
          </div>
          <div className="col-md-6 large-card p-4 d-flex flex-column">
            
              <div className="work-img">
                <img src={work2} alt="Work 2" className="img-fluid" />
              </div>
              <div className="d-flex justify-content-between align-items-center mt-2 p-3">
                    <h6 className="d-inline-block">E-COMMERCE</h6>
                    <div className="d-inline-block"><FaArrowUp size={20} color="white"  /></div>
                    
              </div>
              <div className="mt-5 p-3 mt-auto">
                <h1 ><a className="text-decoration-none text-white text-uppercase cursor-pointer" href="https://www.europesnacks.com/" target="_blank" rel="noopener">EUROPE SNACKS <sup className="count">('24)</sup> </a></h1>
                <div className="subtext mt-3">
                    Europe Snacks is a leading provider of private-label savory snacks across France, the UK, and Spain. Europe Snacks offers a wide variety of crisps and snacks tailored to meet specific brand requirements while anticipating market trends and exceeding consumer expectations.
                </div>
              </div>
              
            
          </div>
        </div>

        {/* Second Row - 4 Smaller Cards */}
        <div className="row ">
          {works.map((work, index) => (
            <div className="col-md-3 col-sm-6 small-card d-flex flex-column p-4 " key={index}>
              
                <div className="work-img">
                    <img src={work.image} alt={`Work ${index + 3}`} className="img-fluid" />
                </div>
                <div className="d-flex justify-content-between align-items-center mt-2 p-3">
                    <h6 className="d-inline-block">E-COMMERCE</h6>
                    <div className="d-inline-block"><FaArrowUp size={20} color="white"  /></div>
                    
                </div>
                <div className="mt-5 p-3 mt-auto">
                <h3><a className="text-decoration-none text-white cursor-pointer" href={work.link} target="_blank" rel="noopener">{work.name}<sup className="count"> ('24)</sup> </a></h3>
              </div>
                
              
            </div>
          ))}
        </div>
      
    </section>
  );
}
