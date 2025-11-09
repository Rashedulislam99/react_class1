import React from 'react'

const Footer = () => {
  return (
    <>
    
    
    
    
    <footer className="bg-dark text-light pt-4 mt-5">
  <div className="container">
    <div className="row">
      {/* About */}
      <div className="col-md-4 mb-3">
        <h5 className="text-uppercase fw-bold">About Us</h5>
        <p>
          We build modern web applications with a focus on performance,
          design, and user experience.
        </p>
      </div>
      {/* Quick Links */}
      <div className="col-md-4 mb-3">
        <h5 className="text-uppercase fw-bold">Quick Links</h5>
        <ul className="list-unstyled">
          <li><a href="#" className="text-light text-decoration-none">Home</a></li>
          <li><a href="#" className="text-light text-decoration-none">About</a></li>
          <li><a href="#" className="text-light text-decoration-none">Services</a></li>
          <li><a href="#" className="text-light text-decoration-none">Contact</a></li>
        </ul>
      </div>
      {/* Contact */}
      <div className="col-md-4 mb-3">
        <h5 className="text-uppercase fw-bold">Contact</h5>
        <p><i className="bi bi-geo-alt-fill" /> Dhaka, Bangladesh</p>
        <p><i className="bi bi-telephone-fill" /> +880 1234 567890</p>
        <p><i className="bi bi-envelope-fill" /> info@example.com</p>
      </div>
    </div>
  </div>
  <div className="text-center p-3 border-top border-secondary mt-3">
    © <span id="year" /> Your Company | All Rights Reserved
  </div>
</footer>

    
    
    
    
    
    </>
  )
}

export default Footer