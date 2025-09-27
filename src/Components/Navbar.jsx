import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';
import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';

function Navbarr() {
  return (
    <Navbar expand="lg" className="navbar py-4 px-5">
      <Container fluid className="d-flex align-items-center justify-content-between">

        <div className="d-flex align-items-center">
          <img
            src="/round-logo.svg"
            alt="Round Logo"
            className="logo me-2"
          />
          <h3 className="ss navbar-heading m-0">ARTIST</h3>
        </div>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">

          <Nav className="nv mx-auto gap-4" navbarScroll>
            <Nav.Link as={Link} to="/" className='text-dark'>FEATURED</Nav.Link>
            <Nav.Link as={Link} to="/about" className='text-dark'>ABOUT</Nav.Link>
            <Nav.Link as={Link} to="/contact" className='text-dark'>CONTACT</Nav.Link>
          </Nav>

          <div className="d-flex align-items-center gap-2">
            <Link to="/subs">
              <Button variant="outline-dark" className="sbs">SUBSCRIBE</Button>
            </Link>
          </div>

        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Navbarr;
