import React from "react";

function Contact() {
  return (
    <main>
      {/* Hero Section */}
      <div className="slider-area2">
        <div className="slider-height2 d-flex align-items-center">
          <div className="container">
            <div className="row">
              <div className="col-xl-12">
                <div className="hero-cap hero-cap2 pt-70">
                  <h2>Contact Me</h2>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Section */}
      <section className="contact-section">
        <div className="container">

        

          <div className="row">
            <div className="col-12">
              <h2 className="contact-title">Get in Touch</h2>
            </div>

            {/* Contact Form */}
            <div className="col-lg-8">
              <form className="form-contact">
                <div className="row">
                  <div className="col-12">
                    <div className="form-group">
                      <textarea
                        className="form-control w-100"
                        placeholder="Enter Message"
                        rows="6"
                      ></textarea>
                    </div>
                  </div>

                  <div className="col-sm-6">
                    <div className="form-group">
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Enter your name"
                      />
                    </div>
                  </div>

                  <div className="col-sm-6">
                    <div className="form-group">
                      <input
                        type="email"
                        className="form-control"
                        placeholder="Enter email address"
                      />
                    </div>
                  </div>

                  <div className="col-12">
                    <div className="form-group">
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Enter Subject"
                      />
                    </div>
                  </div>
                </div>

                <div className="form-group mt-3">
                  <button type="submit" className="button button-contactForm boxed-btn">
                    Send
                  </button>
                </div>
              </form>
            </div>

            {/* Contact Info */}
            <div className="col-lg-3 offset-lg-1">
              <div className="media contact-info">
                <div className="media-body">
                  <h3>SURJANI TOWN, KARACHI.</h3>
                  <p>Rosemead, CA 91770</p>
                </div>
              </div>

              <div className="media contact-info">
                <div className="media-body">
                  <h3>03132215497</h3>
                  <p>Mon to Fri 9am to 6pm</p>
                </div>
              </div>

              <div className="media contact-info">
                <div className="media-body">
                  <h3>HARISMEMON422@GMAIL.COM</h3>
                  <p>Send us your query anytime!</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Services Area */}
      <section className="services-area">
        <div className="container">
          <div className="row justify-content-between">

            <div className="col-xl-4 col-lg-4 col-md-6 col-sm-8">
              <div className="single-services mb-40">
                <div className="features-caption">
                  <h3>Location</h3>
                  <p>You’ll look at graphs and charts in Task One.</p>
                </div>
              </div>
            </div>

            <div className="col-xl-3 col-lg-4 col-md-6 col-sm-8">
              <div className="single-services mb-40">
                <div className="features-caption">
                  <h3>Phone</h3>
                  <p>(90) 277 278 2566</p>
                </div>
              </div>
            </div>

            <div className="col-xl-3 col-lg-4 col-md-6 col-sm-8">
              <div className="single-services mb-40">
                <div className="features-caption">
                  <h3>Email</h3>
                  <p>jacson767@gmail.com</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </main>
  );
}

export default Contact;
