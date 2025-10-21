import React from 'react'

import { Link } from 'react-router-dom';
import Header from './Header';


function Home() {
  
  return (
    <div>
      <Header insideHome={true} />
      <div >
        <section style={{
          backgroundImage: "url('https://cdn.vectorstock.com/i/500p/20/28/online-learning-banner-education-platform-vector-23242028.jpg')",
          backgroundAttachment: "fixed",
          backgroundPosition: "top",
          backgroundSize: "cover",
          height: "580px"

        }} className='container-fluid'>
          <div className="row">
            <div className="col-md-4 d-flex flex-column justify-content-center align-items-center  ms-5 py-5 mt-5 text-center"
              style={{ minHeight: "280px", textAlign: "center" }}>
              <h1 className='text-light'>Welcome to Coursera Online Learning Platform</h1>
              <br />
              <p className='text-light'>Learn from top universities and industry experts at your own pace. Explore courses, gain new skills, and advance your career — anytime, anywhere.</p>
              <br />
              <Link to={"/Cousre"}>
                <button className='btn btn-primary '>Browse Courses</button>
              </Link>
            </div>
            <div className="col-md-4"></div>
            <div className="col-md-4"></div>



          </div>
        </section>
      </div>
    </div>
  )
}

export default Home
