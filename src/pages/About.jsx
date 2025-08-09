import '../CSS/About.css'

const About = () => {
  return (
   <div className='about  bg-black py-5  '>
        <div className='d-flex align-items-center flex-column mt-5 p-5  '>
            <h1 className="display-5 fw-bold mt-5 ext-center text-white py-5">About Us<br />
               
            </h1>
            <p className='text-white fw-semibold text-center z-2 subtext text-wrap'>
                By designing high-performing digital experiences that are effective in achieving business goals while still
                providing an aesthetically beautiful and intuitive product that users love.
            </p>
            <a href="#contact" className="btn start-project-btn ms-lg-3 my-4">
                Connect with us
            </a>
            
        </div>
        <div className="bg-white">
            <div className="container py-5 ">
                <h1 className='fs-4 text-black my-3 pt-5'>We are Cleverso Software</h1>
                <p className='fw-semibold mb-4'>We help peoples around the world to grow in their businesses by providing them Mobile apps development, Website development with the finest UI and UX Design and make them leads first by digital marketing.</p>
                <p className='fw-semibold mb-4'>We help peoples around the world to grow in their businesses by providing them Mobile apps development, Website development with the finest UI and UX Design and make them leads first by digital marketing.</p>
                <p className='fw-semibold mb-4'>We are bound to develop our internal culture which aims for the Enlightenment of our employees for a better and flourishing future and provide them with opportunities for self-development in professional as well as in personal life.</p>
            </div>

        </div>
    </div>
  )
}

export default About