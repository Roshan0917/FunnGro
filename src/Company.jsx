import {
  FaUsers,
  FaBolt,
  FaShieldAlt,
  FaBriefcase
} from "react-icons/fa";

function Company() {
  return (
    <>

      {/* HERO */}

      <section className="company-hero">

        <div className="company-left">

          <span className="badge">
            🚀 Trusted by 500+ Companies
          </span>

          <h1>
            Hire India's
            <span> Brightest Teen Talent</span>
          </h1>

          <p>
            Funngro helps businesses discover motivated teenagers
            with real-world skills in development, design,
            marketing, AI and content creation.
          </p>

          <div className="hero-btns">

            <button className="primary-btn">
              Start Hiring
            </button>

            <button className="secondary-btn">
              Learn More
            </button>

          </div>

        </div>

        <div className="company-right">

          <img
            src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=900"
            alt="Company Team"
          />

        </div>

      </section>

      {/* STATS */}

      <section className="company-stats">

        <div>
          <h2>50K+</h2>
          <p>Teen Talent</p>
        </div>

        <div>
          <h2>500+</h2>
          <p>Companies</p>
        </div>

        <div>
          <h2>10K+</h2>
          <p>Projects</p>
        </div>

        <div>
          <h2>4.9★</h2>
          <p>Rating</p>
        </div>

      </section>

      {/* WHY */}

      <section className="why-company">

        <h2>Why Choose Funngro?</h2>

        <p>
          Everything your company needs to hire talented teenagers.
        </p>

        <div className="why-grid">

          <div className="why-card">

            <FaUsers className="icon"/>

            <h3>Verified Talent</h3>

            <p>
              Every student profile is carefully verified.
            </p>

          </div>

          <div className="why-card">

            <FaBolt className="icon"/>

            <h3>Fast Hiring</h3>

            <p>
              Hire interns within days instead of weeks.
            </p>

          </div>

          <div className="why-card">

            <FaShieldAlt className="icon"/>

            <h3>Secure Platform</h3>

            <p>
              Safe collaboration and trusted communication.
            </p>

          </div>

          <div className="why-card">

            <FaBriefcase className="icon"/>

            <h3>Affordable</h3>

            <p>
              Save hiring cost while discovering future employees.
            </p>

          </div>

        </div>

      </section>

            {/* HOW IT WORKS */}

      <section className="work">

        <h2>How Funngro Works</h2>

        <p>
          Hiring talented teenagers is simple and quick.
        </p>

        <div className="work-grid">

          <div className="work-card">

            <div className="circle">1</div>

            <h3>Post Your Requirement</h3>

            <p>
              Share your project or internship opportunity in minutes.
            </p>

          </div>

          <div className="work-card">

            <div className="circle">2</div>

            <h3>Receive Applications</h3>

            <p>
              Get applications from verified and skilled teenagers.
            </p>

          </div>

          <div className="work-card">

            <div className="circle">3</div>

            <h3>Hire & Collaborate</h3>

            <p>
              Start working with young innovators immediately.
            </p>

          </div>

        </div>

      </section>


      {/* TESTIMONIALS */}

      <section className="testimonials">

        <h2>What Companies Say</h2>

        <div className="testimonial-grid">

          <div className="testimonial-box">

            <p>
              "Funngro helped us hire amazing young developers for our startup.
              The entire process was smooth."
            </p>

            <h4>— Startup Founder</h4>

          </div>

          <div className="testimonial-box">

            <p>
              "We found creative interns within days. Highly recommended!"
            </p>

            <h4>— HR Manager</h4>

          </div>

          <div className="testimonial-box">

            <p>
              "Excellent platform for discovering future talent."
            </p>

            <h4>— Product Manager</h4>

          </div>

        </div>

      </section>


      {/* CTA */}

      <section className="company-cta">

        <h2>Ready to Hire the Next Generation?</h2>

        <p>
          Join hundreds of companies already using Funngro.
        </p>

        <button className="primary-btn">
          Start Hiring Today
        </button>

      </section>

    </>
  );
}

export default Company;