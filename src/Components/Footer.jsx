import React, { useState } from "react";
import "./Footer.css";
import { Col, Row, Container } from "react-bootstrap";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = () => {
    if (!email.trim() || !email.includes("@")) {
      setStatus("❌ Please enter a valid email address.");
      return;
    }

    setSubmitting(true);
    setStatus("⏳ Please wait...");

    setTimeout(() => {
      const isSuccess = true;

      if (isSuccess) {
        setStatus("✅ Thanks for subscribing!");
        setEmail("");
      } else {
        setStatus("⚠️ Something went wrong. Please try again.");
      }

      setSubmitting(false);
    }, 2000);
  };

  return (
    <footer className="footer">
      <Container fluid>
        <div className="footer-columns">
          <div className="stay-inspired">
            <h3>Stay Inspired</h3>
            <p>Join for exclusive insights, curated stories, and creative inspiration.</p>

            <div className="email-input">
              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={submitting}
              />
              <button onClick={handleSubmit} disabled={submitting}>
                {submitting ? "Submitting..." : "SUBMIT"}
              </button>
            </div>

            {status && <p className="privacy-note">{status}</p>}
          </div>

          <div className="column-group">
            <div className="column">
              <h3 className="w">HOME VARIANTS</h3>
              <ul>
                <li>HOME 1</li>
                <li>HOME 2</li>
                <li>HOME 3</li>
              </ul>
            </div>
            <div className="column">
              <h3 className="w">ARTICLE VARIANTS</h3>
              <ul>
                <li>ARTICLE 1</li>
                <li>ARTICLE 2</li>
                <li>ARTICLE 3</li>
              </ul>
            </div>
            <div className="column">
              <h3 className="w">NAVIGATION</h3>
              <ul>
                <li>CONTACT US</li>
                <li>ABOUT</li>
                <li>TOPICS</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="footer-image">
          <img
            src="/round-logo-darkgrey.svg"
            alt="Footer Logo"
            className="big-image"
          />
          <div className="big-icon">
            <span className="logo-text">ARTIST</span>
          </div>
        </div>

        <div className="footer-bottom">
          <Row>
            <Col md={12} className="text-start">
              <p>© 2025 ARTLST. All rights reserved.</p>
            </Col>
          </Row>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
