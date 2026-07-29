import {
  FaLaptopCode,
  FaMoneyBillWave,
  FaCertificate,
  FaRocket,
  FaArrowRight,
  FaBriefcase,
  FaPalette,
  FaBullhorn,
  FaRobot,
} from "react-icons/fa";

function Teen() {
  return (
    <>

      {/* HERO */}

      <section className="teen-hero">

        <div className="teen-left">

          <span className="badge">
            🚀 India's #1 Teen Work Platform
          </span>

          <h1>
            Learn.
            <span> Earn.</span>
            Grow.
          </h1>

          <p>
            Work with startups and leading companies, build your
            portfolio, earn money and gain real-world experience
            while you're still studying.
          </p>

          <div className="hero-btns">

            <button className="primary-btn">
              Join Now
            </button>

            <button className="secondary-btn">
              Explore Projects
            </button>

          </div>

        </div>

        <div className="teen-right">

          <img
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=900"
            alt="Students"
          />

        </div>

      </section>


      {/* BENEFITS */}

      <section className="benefits">

        <h2>Why Students Love Funngro</h2>

        <p>
          Everything you need to kickstart your career.
        </p>

        <div className="benefit-grid">

          <div className="benefit-card">

            <FaMoneyBillWave className="icon"/>

            <h3>Earn Money</h3>

            <p>
              Get paid while working on exciting real-world projects.
            </p>

          </div>

          <div className="benefit-card">

            <FaLaptopCode className="icon"/>

            <h3>Build Skills</h3>

            <p>
              Learn coding, design, AI, marketing and much more.
            </p>

          </div>

          <div className="benefit-card">

            <FaCertificate className="icon"/>

            <h3>Certificates</h3>

            <p>
              Earn certificates that strengthen your resume.
            </p>

          </div>

          <div className="benefit-card">

            <FaRocket className="icon"/>

            <h3>Career Growth</h3>

            <p>
              Build a strong portfolio before graduation.
            </p>

          </div>

        </div>

      </section>


      {/* HOW */}

      <section className="work">

        <h2>How It Works</h2>

        <div className="work-grid">

          <div className="work-card">

            <div className="circle">1</div>

            <h3>Create Profile</h3>

            <p>
              Sign up and showcase your skills.
            </p>

          </div>

          <div className="work-card">

            <div className="circle">2</div>

            <h3>Apply for Projects</h3>

            <p>
              Browse projects from top companies.
            </p>

          </div>

          <div className="work-card">

            <div className="circle">3</div>

            <h3>Earn & Grow</h3>

            <p>
              Complete projects and get rewarded.
            </p>

          </div>

        </div>

      </section>


      {/* PROJECTS */}

      <section className="categories">

        <h2>Popular Project Categories</h2>

        <div className="category-grid">

          <div className="category-card">
            <FaLaptopCode />
            <h3>Web Development</h3>
          </div>

          <div className="category-card">
            <FaPalette />
            <h3>Graphic Design</h3>
          </div>

          <div className="category-card">
            <FaBullhorn />
            <h3>Digital Marketing</h3>
          </div>

          <div className="category-card">
            <FaRobot />
            <h3>AI & ML</h3>
          </div>

        </div>

      </section>


      {/* STATS */}

      <section className="company-stats">

        <div>
          <h2>50K+</h2>
          <p>Students</p>
        </div>

        <div>
          <h2>10K+</h2>
          <p>Projects</p>
        </div>

        <div>
          <h2>500+</h2>
          <p>Companies</p>
        </div>

        <div>
          <h2>₹2Cr+</h2>
          <p>Earnings</p>
        </div>

      </section>


      {/* TESTIMONIAL */}

      <section className="testimonials">

        <h2>Student Success Stories</h2>

        <div className="testimonial-grid">

          <div className="testimonial-box">

            <p>
              "I earned my first income while still in college."
            </p>

            <h4>— Aman Sharma</h4>

          </div>

          <div className="testimonial-box">

            <p>
              "Funngro helped me build a professional portfolio."
            </p>

            <h4>— Priya Singh</h4>

          </div>

          <div className="testimonial-box">

            <p>
              "The projects improved my confidence and skills."
            </p>

            <h4>— Rahul Verma</h4>

          </div>

        </div>

      </section>


      {/* CTA */}

      <section className="company-cta">

        <h2>
          Ready to Start Your Career?
        </h2>

        <p>
          Join thousands of students already learning and earning.
        </p>

        <button className="primary-btn">

          Download App

          <FaArrowRight />

        </button>

      </section>

    </>
  );
}

export default Teen;