import React, { useEffect, useRef, useState } from 'react';
import './home.scss'; // Import the SCSS file
import housecleaning from '../assets/image/housecleaning.jpeg';
import logo from '../assets/image/logo.png'

const HousekeepingWebsite = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const heroRef = useRef<HTMLElement | null>(null);
  const statsRef = useRef(null);

  // Custom Icon Components
  const ChevronLeft = () => (
    <svg className="w-6 h-6" fill="#000" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
    </svg>
  );

  const ChevronRight = () => (
    <svg className="w-6 h-6 text-black" fill="#000" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" fill="#000"/>
    </svg>
  );

  const Phone = ({ className = "w-6 h-6" }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
    </svg>
  );

  const Mail = ({ className = "w-6 h-6" }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
  );

  const MapPin = ({ className = "w-6 h-6" }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  );

  const Star = ({ className = "w-6 h-6" }) => (
    <svg className={className} fill="currentColor" viewBox="0 0 20 20">
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  );

  const Users = ({ className = "w-6 h-6" }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a4 4 0 11-8 0 4 4 0 018 0z" />
    </svg>
  );

  const Clock = ({ className = "w-6 h-6" }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="10" />
      <polyline points="12,6 12,12 16,14" />
    </svg>
  );

  const Shield = ({ className = "w-6 h-6" }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
    </svg>
  );

  const Award = ({ className = "w-6 h-6" }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <circle cx="12" cy="8" r="7" />
      <polyline points="8.21,13.89 7,23 12,20 17,23 15.79,13.88" />
    </svg>
  );

  const Menu = () => (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  );

  const X = () => (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
    </svg>
  );

  const services = [
    {
      title: "Regular House Cleaning",
      description: "Professional weekly and monthly cleaning services for your home with trained staff",
      image: `${housecleaning}`,
      price: "Starting from $50/visit",
      features: ["Dusting & Vacuuming", "Kitchen Cleaning", "Bathroom Sanitization"],
    },
    {
      title: "Deep Cleaning",
      description: "Comprehensive cleaning service for move-ins, move-outs, and seasonal cleaning needs",
      image: "https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?w=400&h=300&fit=crop&auto=format",
      price: "Starting from $150/session",
      features: ["Complete Deep Clean", "Appliance Cleaning", "Window Washing"],
    },
    {
      title: "Office Cleaning",
      description: "Professional cleaning services for offices and commercial spaces with flexible timing",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&h=300&fit=crop&auto=format",
      price: "Custom quotes available",
      features: ["Daily Maintenance", "Sanitization", "Waste Management"],
    },
    {
      title: "Post-Construction Cleanup",
      description: "Specialized cleaning after renovation or construction projects with heavy-duty equipment",
      image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=400&h=300&fit=crop&auto=format",
      price: "Starting from $200/project",
      features: ["Debris Removal", "Dust Elimination", "Final Polishing"],
    },
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      rating: 5,
      comment: "Excellent service! The cleaning staff is professional and thorough. My house has never looked better. They arrive on time and use eco-friendly products.",
      location: "Downtown Area",
      service: "Regular House Cleaning",
    },
    {
      name: "Michael Chen",
      rating: 5,
      comment: "Very reliable and trustworthy. They've been cleaning our office for 6 months with consistent quality. Our employees love the fresh environment.",
      location: "Business District",
      service: "Office Cleaning",
    },
    {
      name: "Emily Rodriguez",
      rating: 5,
      comment: "Amazing deep cleaning service! They transformed our home after renovation. Every corner was spotless and the team was incredibly professional.",
      location: "Suburban Area",
      service: "Deep Cleaning",
    },
  ];

  const stats = [
    { icon: Users, number: "500+", label: "Happy Clients" },
    { icon: Clock, number: "2000+", label: "Hours Worked" },
    { icon: Shield, number: "100%", label: "Insured & Bonded" },
    { icon: Award, number: "5★", label: "Average Rating" },
  ];

  const teamMembers = [
    {
      name: "Maria Garcia",
      role: "Senior Cleaning Specialist",
      experience: "8 years",
      image: `https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&auto=format`,
    },
    {
      name: "James Wilson",
      role: "Commercial Cleaning Lead",
      experience: "6 years",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&auto=format",
    },
    {
      name: "Ana Petrova",
      role: "Deep Cleaning Expert",
      experience: "5 years",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&auto=format",
    },
  ];

  useEffect(() => {
    const animateOnScroll = () => {
      const elements = document.querySelectorAll('[data-aos]');
      elements.forEach((element) => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;

        if (elementTop < window.innerHeight - elementVisible) {
          element.classList.add('aos-animate');
        }
      });
    };

    const heroElements = heroRef.current?.querySelectorAll('.hero-animate');
    if (heroElements) {
      heroElements.forEach((element:any, index:any) => {
        setTimeout(() => {
          element.style.opacity = '1';
          element.style.transform = 'translateY(0)';
        }, index * 200);
      });
    }

    window.addEventListener('scroll', animateOnScroll);
    animateOnScroll();

    return () => window.removeEventListener('scroll', animateOnScroll);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <div className="min-h-screen bg-white overflow-x-hidden w-[100vw]">
      {/* Header */}
      <header>
        <div className="container"  >
          <div className="sub_container">
            <div className="logo-container">
              <div className="logo">
                <img src={logo} alt="logo" />
              </div>
              <h1 className="gradient-text">Tatvamasi Eco Client Solutions</h1>
            </div>

            <nav className="desktop-nav">
              <a href="#home">
                <span>🏠</span>
                <span>Home</span>
              </a>
              <a href="#services">
                <span>💼</span>
                <span>Services</span>
              </a>
              <a href="#about">
                <span>ℹ️</span>
                <span>About</span>
              </a>
              <a href="#contact">
                <Phone className="w-4 h-4" />
                <span>Contact</span>
              </a>
            </nav>

            <div className="header-actions">
              {/* <button className="get-quote-btn btn-primary">Get Quote</button> */}
              <button onClick={toggleMenu} className="menu-btn">
                {isMenuOpen ? <X /> : <Menu />}
              </button>
            </div>
          </div>

          {isMenuOpen && (
            <nav className="mobile-nav">
              <div className="mobile-menu">
                <a href="#home" onClick={toggleMenu}>🏠 Home</a>
                <a href="#services" onClick={toggleMenu}>💼 Services</a>
                <a href="#about" onClick={toggleMenu}>ℹ️ About</a>
                <a href="#contact" onClick={toggleMenu}>📞 Contact</a>
                {/* <button className="btn-primary">Get Quote</button> */}
              </div>
            </nav>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" ref={heroRef}>
        <div className="container">
          <div className="hero-grid">
            <div className="hero-text">
              <h2 className="hero-title hero-animate">
                Professional
                <span className="gradient-text">Housekeeping</span>
                <span>Services</span>
              </h2>
              <p className="hero-subtitle hero-animate">
                Expert manpower supply for all your cleaning needs. Trusted, insured, and professional cleaning services for homes and offices across the city.
              </p>
              {/* <div className="hero-buttons hero-animate">
                <button className="btn-primary primary">Book Now</button>
                <button className="secondary">Learn More</button>
              </div> */}
            </div>

            <div className="hero-image">
              <div className="hero-animate">
                <img
                  src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800&h=600&fit=crop&auto=format&q=80"
                  alt="Professional Cleaning Service"
                  loading="eager"
                />
                <div className="rating-card">
                  <div className="rating">
                    <div className="stars">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-400" />
                      ))}
                    </div>
                    <span>4.9/5 Rating</span>
                  </div>
                  <p>500+ Happy Customers</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section" ref={statsRef}>
        <div className="container">
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <div key={index} className="stat-item" data-aos="fade-up" style={{ transitionDelay: `${index * 100}ms` }}>
                <div className="icon-container">
                  <stat.icon className=" text-white" />
                </div>
                <h3>{stat.number}</h3>
                <p>{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services">
        <div className="container">
          <div className="section-header" data-aos="fade-up">
            <h2>Our Services</h2>
            <p>Comprehensive cleaning solutions tailored to your specific needs with trained professionals</p>
          </div>

          <div className="services-grid">
            {services.map((service, index) => (
              <div key={index} className="service-card card-hover" data-aos="fade-up" style={{ transitionDelay: `${index * 100}ms` }}>
                <div className="image-container">
                  <img src={service.image} alt={service.title} loading="lazy" />
                  <div className="gradient-overlay"></div>
                </div>
                <div className="card-content">
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <div className="features">
                    <ul>
                      {service.features.map((feature, idx) => (
                        <li key={idx}>
                          <div className="bullet"></div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                  {/* <div className="card-footer">
                    <span>{service.price}</span>
                    <button>Learn More</button>
                  </div> */}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Carousel */}
      <section className="testimonials-section">
        <div className="container">
          <div className="section-header" data-aos="fade-up">
            <h2>What Our Clients Say</h2>
            <p>Trusted by hundreds of satisfied customers</p>
          </div>

          <div className="carousel-container">
            <div className="carousel">
              <div className="carousel-track" style={{ transform: `translateX(-${currentSlide * 100}%)` }}>
                {testimonials.map((testimonial, index) => (
                  <div key={index} className="testimonial">
                    <div className="testimonial-content">
                      <div className="stars">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="w-5 h-5 sm:w-6 sm:h-6 text-yellow-400" />
                        ))}
                      </div>
                      <p>"{testimonial.comment}"</p>
                      <div className="testimonial-info">
                        <h4>{testimonial.name}</h4>
                        <p>{testimonial.location}</p>
                        <p className="service">{testimonial.service}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <button onClick={prevSlide} className="carousel-btn prev">
              <ChevronLeft />
            </button>
            <button onClick={nextSlide} className="carousel-btn next">
              <ChevronRight />
            </button>

            <div className="carousel-dots">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={index === currentSlide ? 'active' : ''}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="team-section">
        <div className="container">
          <div className="section-header" data-aos="fade-up">
            <h2>Our Professional Team</h2>
            <p>Meet our experienced and trained cleaning professionals</p>
          </div>

          <div className="team-grid">
            {teamMembers.map((member, index) => (
              <div key={index} className="team-card card-hover" data-aos="fade-up" style={{ transitionDelay: `${index * 100}ms` }}>
                <div className="card-content">
                  <img src={member.image} alt={member.name} loading="lazy" />
                  <h3>{member.name}</h3>
                  <p className="role">{member.role}</p>
                  <p className="experience">{member.experience} experience</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about">
        <div className="container">
          <div className="about-grid">
            <div className="about-content" data-aos="fade-right">
              <h2>Why Choose Tatvamasi Eco Client Solutions?</h2>
              <div className="features">
                <div className="feature-item">
                  <div className="icon-container">
                    <Shield className="w-6 h-6 text-white" />
                  </div>
                  <div className="feature-text">
                    <h3>Fully Insured & Bonded</h3>
                    <p>All our staff are thoroughly vetted, background checked, insured, and bonded for your complete peace of mind and security.</p>
                  </div>
                </div>
                <div className="feature-item">
                  <div className="icon-container">
                    <Users className="w-6 h-6 text-white" />
                  </div>
                  <div className="feature-text">
                    <h3>Trained Professionals</h3>
                    <p>Our cleaning staff undergo rigorous training programs and continuous education to deliver exceptional results every single time.</p>
                  </div>
                </div>
                <div className="feature-item">
                  <div className="icon-container">
                    <Clock className="w-6 h-6 text-white" />
                  </div>
                  <div className="feature-text">
                    <h3>Flexible Scheduling</h3>
                    <p>We work around your busy schedule with convenient booking options, same-day service, and reliable, punctual staff.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="about-image" data-aos="fade-left">
              <img
                src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&h=600&fit=crop&auto=format&q=80"
                alt="Professional Cleaning Team at Work"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact">
        <div className="container">
          <div className="section-header" data-aos="fade-up">
            <h2>Get In Touch</h2>
            <p>Ready to experience professional cleaning services?</p>
          </div>

          <div className="contact-grid">
            <div className="contact-card" data-aos="fade-up">
              <div className="icon-container">
                <Phone className="w-8 h-8 text-white" />
              </div>
              <h3>Call Us</h3>
              <p>+91 9902322202</p>
              <p className="subtext">Mon-Sat 8AM-10PM</p>
            </div>
            <div className="contact-card" data-aos="fade-up" style={{ transitionDelay: '100ms' }}>
              <div className="icon-container">
                <Mail className="w-8 h-8 text-white" />
              </div>
              <h3>Email Us</h3>
              <p>info@tatvamasi-eco.com</p>
              <p className="subtext">24/7 Response</p>
            </div>
            <div className="contact-card span-2" data-aos="fade-up" style={{ transitionDelay: '200ms' }}>
              <div className="icon-container">
                <MapPin className="w-8 h-8 text-white" />
              </div>
              <h3>Visit Us</h3>
              <p>No. 71, 1st Main Road, Garudacharpalya</p>
              <p>Mahadevapura, Bengaluru 560048</p>
            </div>
          </div>

          {/* <div className="consultation-btn" data-aos="fade-up" style={{ transitionDelay: '300ms' }}>
            <button>Schedule Free Consultation</button>
          </div> */}
        </div>
      </section>

      {/* Footer */}
      <footer>
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <div className="brand-logo">
                <div className="logo">
                 <img src={logo} alt="logo" />
                </div>
                <h3>Tatvamasi Eco Client Solutions</h3>
              </div>
              <p>Professional manpower supply for all your cleaning needs. Serving the community with excellence since 2020.</p>
              <div className="social-links">
                <div className="social-icon">
                  <span>f</span>
                </div>
                <div className="social-icon">
                  <span>t</span>
                </div>
                <div className="social-icon">
                  <span>in</span>
                </div>
              </div>
            </div>

            <div className="footer-section">
              <h4>Services</h4>
              <ul>
                <li>House Cleaning</li>
                <li>Office Cleaning</li>
                <li>Deep Cleaning</li>
                <li>Post-Construction</li>
                <li>Window Cleaning</li>
                <li>Carpet Cleaning</li>
              </ul>
            </div>

            <div className="footer-section">
              <h4>Company</h4>
              <ul>
                <li>About Us</li>
                <li>Our Team</li>
                <li>Careers</li>
                <li>Reviews</li>
                <li>Blog</li>
                <li>FAQ</li>
              </ul>
            </div>

            <div className="footer-section contact-info">
              <h4>Contact Info</h4>
              <ul>
                <li>
                  <Phone className="w-4 h-4" />
                  <span>+91 9902322202</span>
                </li>
                <li>
                  <Mail className="w-4 h-4" />
                  <span>info@tatvamasi-eco.com</span>
                </li>
                <li>
                  <MapPin className="w-4 h-4" />
                  <span>No. 71, 1st Main Road, Garudacharpalya, Mahadevapura, Bengaluru 560048</span>
                </li>
                <li>
                  <Clock className="w-4 h-4" />
                  <span>Mon-Sat 8AM-10PM</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <div className="footer-content">
              <p>&copy; 2024 Tatvamasi Eco Client Solutions. All rights reserved.</p>
              <div className="footer-links">
                <a href="#">Privacy Policy</a>
                <a href="#">Terms of Service</a>
                <a href="#">Cookie Policy</a>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Action Button - Mobile */}
      <div className="floating-action-btn">
        <button className="btn-primary">
          <Phone className="w-6 h-6" />
        </button>
      </div>

      {/* Back to Top Button */}
      <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="back-to-top">
        <div className="rotate-icon">
          <ChevronRight />
        </div>
      </button>
    </div>
  );
};

export default HousekeepingWebsite;