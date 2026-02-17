import React from "react";

const Home = () => {
  return (
    <main>
      {/* Slider Area Start */}
      <div className="slider-area position-relative">
        <div className="slider-active">
          <div className="single-slider slider-height d-flex align-items-center">
            <div className="container">
              <div className="row">
                <div className="col-xl-9 col-lg-9 col-md-10">
                  <div className="hero__caption">
                    <span>Hi This is Zacson</span>
                    <h1>Gym Trainer</h1>
                    <a href="/courses" className="border-btn hero-btn">
                      My Courses
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Slider Area End */}

      {/* Training Categories */}
      <section className="traning-categories black-bg">
        <div className="container-fluid">
          <div className="row">
            <div className="col-xl-6 col-lg-6">
              <div className="single-topic text-center mb-30">
                <div className="topic-img">
                  <img src="/assets/img/gallery/cat1.png" alt="Personal Training" />
                  <div className="topic-content-box">
                    <div className="topic-content">
                      <h3>Personal Training</h3>
                      <p>
                        Professional one-to-one fitness training program.
                      </p>
                      <a href="/courses" className="border-btn">
                        View Courses
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-xl-6 col-lg-6">
              <div className="single-topic text-center mb-30">
                <div className="topic-img">
                  <img src="/assets/img/gallery/cat2.png" alt="Group Training" />
                  <div className="topic-content-box">
                    <div className="topic-content">
                      <h3>Group Training</h3>
                      <p>
                        Train together and stay motivated.
                      </p>
                      <a href="/courses" className="btn">
                        View Courses
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* What I Offer */}
      <section className="team-area fix">
        <div className="container">
          <div className="section-tittle text-center mb-55">
            <h2>What I Offer</h2>
          </div>

          <div className="row">
            {[
              { title: "Body Building", img: "team1.png" },
              { title: "Muscle Gain", img: "team2.png" },
              { title: "Weight Loss", img: "team3.png" },
            ].map((item, index) => (
              <div key={index} className="col-lg-4 col-md-6">
                <div className="single-cat text-center mb-30">
                  <div className="cat-icon">
                    <img src={`/assets/img/gallery/${item.img}`} alt={item.title} />
                  </div>
                  <div className="cat-cap">
                    <h5>
                      <a href="/services">{item.title}</a>
                    </h5>
                    <p>Professional fitness service for best results.</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="pricing-area section-padding40 fix">
        <div className="container">
          <div className="section-tittle text-center mb-55">
            <h2>Pricing</h2>
          </div>

          <div className="row">
            {[1, 2, 3].map((item) => (
              <div key={item} className="col-lg-4 col-md-6">
                <div className="properties mb-30">
                  <div className="properties__card">
                    <div className="properties__caption">
                      <span className="month">6 Month</span>
                      <p className="mb-25">$30/m <span>(Single class)</span></p>
                      <ul>
                        <li>Free riding</li>
                        <li>Unlimited equipment</li>
                        <li>Personal trainer</li>
                        <li>Weight loss classes</li>
                      </ul>
                      <a href="#" className="border-btn border-btn2">
                        Join Now
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section className="about-area2 fix pt-50 pb-80">
        <div className="support-wrapper align-items-center">
          <div className="right-content2">
            <div className="right-img">
              <img src="/assets/img/gallery/about.png" alt="About" />
            </div>
          </div>
          <div className="left-content2">
            <div className="section-tittle2 mb-20">
              <h2>About Me</h2>
              <p>
                Certified gym trainer with years of experience helping clients achieve their fitness goals.
              </p>
              <a href="/courses" className="border-btn">
                My Courses
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Video */}
      <div
        className="video-area section-bg2 d-flex align-items-center"
        style={{ backgroundImage: "url(/assets/img/gallery/video-bg.png)" }}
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
    </main>
  );
};

export default Home;
