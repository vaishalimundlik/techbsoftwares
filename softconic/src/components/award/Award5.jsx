import React from 'react'

function Award5() {

  // Section Hide
  return null;

  return (
    <div className="home5-award-area mb-130">
      <div className="container">
        <div className="row mb-55 wow animate fadeInUp" data-wow-delay="200ms" data-wow-duration="1500ms">
          <div className="col-lg-12 d-flex align-items-center justify-content-between flex-wrap gap-2">
            <div className="section-title-5">
              <span>Award-Winning</span>
              <h2>Our Accolades</h2>
            </div>
            <div className="section-content">
              <p>Morbi interdum pellentesque nunc, luctusongi pretium nulla luctus at Aliquam.</p>
            </div>
          </div>
        </div>

        <div className="row">
          <div className="col-lg-12 wow animate fadeInUp" data-wow-delay="300ms" data-wow-duration="1500ms">
            <div className="award-wrapper">
              <table>
                <thead>
                  <tr>
                    <td>Awards</td>
                    <td>Category</td>
                    <td>Year</td>
                  </tr>
                </thead>
                <tbody>
                  {/* Existing Rows */}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Award5