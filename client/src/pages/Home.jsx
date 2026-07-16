import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiZap, FiShield, FiLock, FiClock, FiStar, FiAlertCircle } from 'react-icons/fi';

const Home = () => {
  const role = localStorage.getItem('role');

  return (
    <>
      {/* Hero Section */}
      <section className="hero-section-modern">
        <Container>
          <Row className="align-items-center">
            <Col lg={6} className="mb-5 mb-lg-0 pe-lg-5 animate-up">
              <div className="pill-badge">
                <span>New</span> AI-Powered Professional Matching
              </div>
              <h1 className="hero-title-modern">
                Connect with <em>Expert</em> Professionals Today
              </h1>
              <p className="hero-subtitle-modern">
                Discover and hire top-tier talent for any project. Our AI-driven platform matches you with vetted specialists instantly, ensuring high-quality results every time.
              </p>
              
              <div className="d-flex gap-3 flex-wrap">
                <Link to="/providers" className="btn btn-primary px-4 py-2 rounded-pill fw-semibold">
                  Get Started
                </Link>
                <Link to="/services" className="btn btn-outline-secondary px-4 py-2 rounded-pill fw-semibold border-2">
                  View Showcase
                </Link>
              </div>

              <div className="hero-stats">
                <div className="hero-stat">
                  <h3>15k+</h3>
                  <p>Active Experts</p>
                </div>
                <div className="hero-stat">
                  <h3>98%</h3>
                  <p>Success Rate</p>
                </div>
                <div className="hero-stat">
                  <h3>4.9/5</h3>
                  <p>User Rating</p>
                </div>
              </div>
            </Col>

            <Col lg={6} className="animate-up delay-2">
              <div className="hero-image-wrapper">
                <img 
                  src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                  alt="Team collaborating" 
                  className="hero-image"
                />
                
                <div className="floating-profile-card">
                  <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80" alt="Sarah Mitchell" />
                  <div className="floating-profile-info">
                    <h4>Sarah Mitchell</h4>
                    <p>Senior Design Consultant</p>
                    <div className="floating-profile-stars">
                      <FiStar fill="currentColor" />
                      <FiStar fill="currentColor" />
                      <FiStar fill="currentColor" />
                      <FiStar fill="currentColor" />
                      <FiStar fill="currentColor" />
                    </div>
                  </div>
                </div>
              </div>
            </Col>
          </Row>

          {role === 'user' && (
            <Row className="mt-5 pt-5">
              <Col className="text-center">
                <div className="d-inline-block p-4 rounded-3" style={{ background: 'rgba(255, 255, 255, 0.75)', border: '1px solid rgba(219, 227, 239, 0.9)', boxShadow: 'var(--shadow-sm)' }}>
                  <p className="text-muted mb-3 small fw-medium text-uppercase">Need assistance with a provider?</p>
                  <Link to="/complain" className="text-decoration-none">
                    <Button variant="outline-danger" className="px-4 py-2 d-flex align-items-center gap-2 mx-auto">
                      <FiAlertCircle /> Report a Problem
                    </Button>
                  </Link>
                </div>
              </Col>
            </Row>
          )}
        </Container>
      </section>

      {/* Trust Section */}
      <section className="trust-section animate-up delay-1">
        <Container>
          <h2 className="trust-title">Why Businesses Trust ProConnect</h2>
          <p className="trust-subtitle">We bridge the gap between quality and efficiency with our rigorous vetting and AI-assisted workflow tools.</p>
          
          <Row className="g-4 mt-2">
            <Col md={6} lg={3}>
              <div className="trust-card">
                <div className="trust-icon"><FiZap /></div>
                <h4>Instant Matching</h4>
                <p>Our AI algorithm finds the perfect expert for your specific needs in seconds, not hours.</p>
              </div>
            </Col>
            <Col md={6} lg={3}>
              <div className="trust-card">
                <div className="trust-icon"><FiShield /></div>
                <h4>Vetted & Secure</h4>
                <p>Every professional undergoes a multi-step verification process to ensure top-tier quality.</p>
              </div>
            </Col>
            <Col md={6} lg={3}>
              <div className="trust-card">
                <div className="trust-icon"><FiLock /></div>
                <h4>Protected Payments</h4>
                <p>Funds are held in escrow and released only when you are 100% satisfied with the work.</p>
              </div>
            </Col>
            <Col md={6} lg={3}>
              <div className="trust-card">
                <div className="trust-icon"><FiClock /></div>
                <h4>24/7 Support</h4>
                <p>Dedicated success managers available around the clock to assist with your projects.</p>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Categories Section */}
      <section className="categories-section animate-up delay-2">
        <Container>
          <div className="categories-header">
            <div>
              <h2>Popular Service Categories</h2>
              <p className="text-muted mb-0 mt-2">Explore our most requested expertise areas.</p>
            </div>
            <Link to="/categories" className="view-all-link">
              View all categories <FiArrowRight className="ms-1" />
            </Link>
          </div>
          
          <Row className="g-4 mt-4">
            <Col lg={6}>
              <div className="category-card large hover-lift">
                <img src="https://images.unsplash.com/photo-1585704032915-c3400ca199e7?q=80&w=1200&auto=format&fit=crop" alt="Expert Plumbing Services" className="category-img" />
                <div className="category-overlay"></div>
                <div className="category-content">
                  <div className="category-tag">Plumbing</div>
                  <h3>Expert Plumbing Services</h3>
                  <p>Reliable fixes for leaks, installations, and full piping overhauls.</p>
                </div>
              </div>
            </Col>
            <Col lg={6}>
              <Row className="g-4">
                <Col xs={12}>
                  <div className="category-card hover-lift">
                    <img src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=800&auto=format&fit=crop" alt="Electrical Maintenance" className="category-img" />
                    <div className="category-overlay"></div>
                    <div className="category-content">
                      <h3>Electrical Maintenance</h3>
                      <p>Safe and certified electricians for wiring and repairs.</p>
                    </div>
                  </div>
                </Col>
                <Col xs={12}>
                  <div className="category-card hover-lift">
                    <img src="https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?q=80&w=800&auto=format&fit=crop" alt="Appliance Repair" className="category-img" />
                    <div className="category-overlay"></div>
                    <div className="category-content">
                      <h3>Appliance Repair</h3>
                      <p>Quick diagnostics and fixes for your home appliances.</p>
                    </div>
                  </div>
                </Col>
              </Row>
            </Col>
          </Row>
        </Container>
      </section>
    </>
  );
};

export default Home;
