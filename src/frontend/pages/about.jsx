import React from "react";

const About = () => {
  const services = [
    { title: "Body Building", img: "team1.png" },
    { title: "Muscle Gain", img: "team2.png" },
    { title: "Weight Loss", img: "team3.png" },
  ];

  const blogs = [
    { img: "blog1.png", title: "Your Antibiotic One Day To 10 Day Options" },
    { img: "blog2.png", title: "Your Antibiotic One Day To 10 Day Options" },
  ];

  return (
    <main>
      {/* Hero Section */}
      <div className="slider-area2">
        <div className="slider-height2 d-flex align-items-center">
          <div className="container">
            <div className="hero-cap hero-cap2 pt-70 text-center">
              <h2>About Me</h2>
            </div>
          </div>
        </div>
      </div>

      {/* Team / Services */}
      <section className="team-area pt-80">
        <div className="container">
          <div className="row">
            {services.map((item, index) => (
              <div key={index} className="col-lg-4 col-md-6">
                <div className="single-cat text-center mb-30">
                  <div className="cat-icon">
                    <img
                      src={`/assets/img/gallery/${item.img}`}
                      alt={item.title}
                    />
                  </div>
                  <div className="cat-cap">
                    <h5>
                      <a href="/services">{item.title}</a>
                    </h5>
                    <p>
                      Professional fitness training to achieve your goals.
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Area */}
      <section className="about-area2 fix pt-50 pb-80">
        <div className="support-wrapper align-items-center">
          <div className="right-content2">
            <div className="right-img">
              <img
                src="/assets/img/gallery/about.png"
                alt="About Trainer"
              />
            </div>
          </div>

          <div className="left-content2">
            <div className="section-tittle2 mb-20">
              <h2>About Me</h2>
              <p>
                Certified gym trainer with years of experience helping clients
                transform their bodies and lifestyles.
              </p>
              <p className="mb-40">
                I create personalized workout plans, nutrition strategies, and
                provide constant motivation to ensure real results.
              </p>
              <a href="/courses" className="border-btn">
                My Courses
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section className="home-blog-area pt-10 pb-50">
        <div className="container">
          <div className="section-tittle text-center mb-100">
            <h2>From Blog</h2>
          </div>

          <div className="row">
            {blogs.map((blog, index) => (
              <div key={index} className="col-xl-6 col-lg-6 col-md-6">
                <div className="home-blog-single mb-30">
                  <div className="blog-img-cap">
                    <div className="blog-img">
                      <img
                        src={`/assets/img/gallery/${blog.img}`}
                        alt="Blog"
                      />
                    </div>
                    <div className="blog-cap">
                      <span>Gym & Fitness</span>
                      <h3>
                        <a href="/blog-details">{blog.title}</a>
                      </h3>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Video Section */}
      <div
        className="video-area section-bg2 d-flex align-items-center"
        style={{
          backgroundImage:
            "url(/assets/img/gallery/video-bg.png)",
        }}
      >
        <div className="container text-center">
          <a
            className="popup-video btn-icon"
            href="https://www.youtube.com/watch?v=up68UAfH0d0"
            target="_blank"
            rel="noreferrer"
          >
            ▶ Play Video
          </a>
        </div>
      </div>

      {/* Contact Info Section */}
      <section className="services-area">
        <div className="container">
          <div className="row justify-content-between">

            <div className="col-xl-4 col-lg-4 col-md-6 col-sm-8">
              <div className="single-services mb-40 text-center">
                <div className="features-icon">
                  <img src="/assets/img/icon/icon1.svg" alt="Location" />
                </div>
                <div className="features-caption">
                  <h3>Location</h3>
                  <p>Your Gym Location Here</p>
                </div>
              </div>
            </div>

            <div className="col-xl-3 col-lg-4 col-md-6 col-sm-8">
              <div className="single-services mb-40 text-center">
                <div className="features-icon">
                  <img src="/assets/img/icon/icon2.svg" alt="Phone" />
                </div>
                <div className="features-caption">
                  <h3>Phone</h3>
                  <p>(90) 277 278 2566</p>
                  <p>(78) 267 256 2578</p>
                </div>
              </div>
            </div>

            <div className="col-xl-3 col-lg-4 col-md-6 col-sm-8">
              <div className="single-services mb-40 text-center">
                <div className="features-icon">
                  <img src="/assets/img/icon/icon3.svg" alt="Email" />
                </div>
                <div className="features-caption">
                  <h3>Email</h3>
                  <p>jacson767@gmail.com</p>
                  <p>contact56@zacsion.com</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </main>
  );
};

export default About;
