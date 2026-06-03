import { useRouter } from 'next/router'
import React from 'react'

function About3() {
  const currentRoute = useRouter().pathname
  return (
    <div className={`home3-about-section ${currentRoute === "/about"? "sec-mar":""}`}>
  <div className="container-fluid">
    <div className="row g-lg-4 gy-5">
      <div className="col-lg-9">
        <div className="section-title-3 wow animate fadeInUp" data-wow-delay="200ms" data-wow-duration="1500ms">
          <h2>Our Approach</h2>
          <p>We partner with businesses to transform ideas into innovative digital solutions. Through strategic planning, cutting-edge technology, and a customer-centric approach, we deliver scalable products that drive growth, efficiency, and long-term success.</p>
        </div>
        <div className="about-left">
          <div className="about-img  wow animate fadeInUp" data-wow-delay="300ms" data-wow-duration="1500ms">
            <img className="img-fluid magnetic-item" src="assets/img/home-3/home3-about-1.png" alt="" />
          </div>
          <div className="about-content wow animate fadeInUp" data-wow-delay="400ms" data-wow-duration="1500ms">
            <h2>Unlock the potential of your business.</h2>
            <p>Providing reliable, scalable, and high-quality digital solutions backed by technical expertise, innovation, and a commitment to delivering long-term business success.</p>
            <div className="devider" />
            <ul className="about-feature">
              <li>
                <h5>Customized Solutions</h5>
                <p>Services are professional w offerings provided.</p>
              </li>
              <li>
                <h5>Quality Reliability</h5>
                <p>Services are professional w offerings provided.</p>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="col-lg-3">
        <div className="about-right">
          <div className="about-img wow animate fadeInUp" data-wow-delay="200ms" data-wow-duration="1500ms">
            <img className="img-fluid magnetic-item" src="assets/img/home-5/home3-about-2.png" alt="" />
          </div>
          <div className="about-exprience d-flex align-items-center justify-content-center wow animate fadeInUp" data-wow-delay="300ms" data-wow-duration="1500ms">
            <div className="exp-text">
              <img src="assets/img/home-3/rotate-text.png" alt="" />
            </div>
            <div className="years">
              <h2>5<br /><span>Years</span></h2>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>


  )
}

export default About3
