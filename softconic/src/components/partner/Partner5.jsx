import React from 'react'

function Partner5() {
  const partners = [
    "MERCADOS",
    "MANIK MOBILE SHOPPEE",
    "Murarka Investments",
    "InsureBaba",
    "SAMSUNG",
    "GREEN EN",
    "PHOENTX Electricals",
    "OTELLO",
    "MERCADOS",
    "MANIK",
    "GREEN EN",
    "SAMSUNG",
  ];

  return (
    <div className="home5-partner-area mb-130">
      <div className="container">
        <div className="row mb-55 wow animate fadeInUp" data-wow-delay="200ms" data-wow-duration="1500ms">
          <div className="col-lg-12 d-flex align-items-center justify-content-between flex-wrap gap-2">
            <div className="section-title-5">
              <span>Partnerships</span>
              <h2>Our Network</h2>
            </div>
            <div className="section-content">
              <p>Trusted partnerships that help us deliver better business solutions.</p>
            </div>
          </div>
        </div>

        <div className="row">
          <div className="col-lg-12 wow animate fadeInUp" data-wow-delay="300ms" data-wow-duration="1500ms">
            <div className="partner-wrap">
              <ul>
                {partners.map((name, index) => (
                  <li key={index}>
                    <img
                      className="d-none"
                      src={`assets/img/home-5/partner-${String(index + 1).padStart(2, '0')}.svg`}
                      alt=""
                    />
                    <span className="partner-text-logo">{name}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}

export default Partner5