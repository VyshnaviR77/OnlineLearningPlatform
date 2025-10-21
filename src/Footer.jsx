import React from 'react'

function Footer() {
  return (
      <div className="row  p-5  text-light" 
      style={{ backgroundColor: '#e22897ff' ,color:"white"}}>
              <div className="col-lg-3 mb-3">
                  <h5>About Us</h5>
                  <p>Learn top skills from industry experts. Join thousands of learners and advance your career with our curated courses.</p>
              </div>
              <div className="col-lg-3 mb-3">
                  <h5>Quick Links</h5>
                  <ul className="list-unstyled">
                      <li><a href="/" style={{ color: 'white', textDecoration: 'none' }}>Home</a></li>
                      <li><a href="/Cousre" style={{ color: 'white', textDecoration: 'none' }}>Courses</a></li>
                      <li><a href="/Add" style={{ color: 'white', textDecoration: 'none' }}>Add Course</a></li>
                      <li><a href="/Contact" style={{ color: 'white', textDecoration: 'none' }}>Contact</a></li>
                  </ul>
              </div>
              <div className="col-lg-3 mb-3">
                  <h5>Contact</h5>
                  <p>Email: info@example.com</p>
                  <p>Phone: +123 456 7890</p>
              </div>
              <div className="col-lg-3">
                <h5>Follow Us</h5>
              <div className="d-flex gap-2 mt-2">
              <i  class="fa-brands fa-instagram"></i>
              <i class="fa-brands fa-whatsapp"></i>
              <i class="fa-brands fa-twitter"></i>
                  <i class="fa-brands fa-linkedin"></i>
              </div>

              </div>
          </div>
  )
}

export default Footer
