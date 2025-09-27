import React, { useState, useEffect } from 'react'
import { Row, Col } from 'react-bootstrap'
import Card from '@mui/material/Card';
import CardMedia from '@mui/material/CardMedia';    
import Typography from '@mui/material/Typography';
import CardActionArea from '@mui/material/CardActionArea';
import Box from '@mui/material/Box';
import { FaInstagram, FaTwitter, FaLinkedin } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import './FeaturedWriters.css'

const FeaturedWriters = () => {
  const navigate = useNavigate();

  const writers = [
    {
      name: "HARRISON COLE",
      image: "/w1harrison.png",
      path: "/harrison"
    },
    {
      name: "MARGROT WREN",
      image: "/w2margot.png",
      path: "/margot"
    },
    {
      name: "VIKTOR LAGNSTEN",
      image: "/w3victor.png",
      path: "/victor"
    }
  ];

  const [hoveredIndex, setHoveredIndex] = useState(null);

  useEffect(() => {
    if (hoveredIndex !== null) {
      console.log(`Hovered card: ${writers[hoveredIndex].name}`);
    }
  }, [hoveredIndex]);

  return (
    <div className="writers-container">
      <p className="fs-1 fw-semibold mainhead writers-heading mb-2">Featured Writers</p>
      <Row className="px-5 justify-content-center mb-5">
        {writers.map((writer, idx) => (
          <Col md={4} key={writer.name} className='mb-4'>
            <Card
              className="featured-card1"
              onMouseEnter={() => setHoveredIndex(idx)}
              onMouseLeave={() => setHoveredIndex(null)}
              onClick={() => navigate(writer.path)}
              style={{ cursor: "pointer" }}
            >
              <CardActionArea style={{ position: 'relative' }}>
                <CardMedia
                  component="img"
                  height="420"
                  image={writer.image}
                  alt={writer.name}
                  className="featured-img1"
                  style={{ width: "100%", objectFit: "cover" }}
                />
                <Box className="overlay-contentt">
                  <div>
                    <Typography className="overlay-titlee">
                      {writer.name}
                    </Typography>
                  </div>
                </Box>
                {hoveredIndex === idx && (
                  <Box className="social-overlay">
                    <FaInstagram />
                    <FaTwitter />
                    <FaLinkedin />
                  </Box>
                )}
              </CardActionArea>
            </Card>
          </Col>
        ))}
      </Row>

      <Row className="px-5 mb-5">
        <Col md={12}>
          <Card className="featured-card2">
            <CardActionArea style={{ position: 'relative' }}>
              <CardMedia
                component="img"
                height="420"
                image="/partnerus.webp"
                alt="girl with headphone"
                className="featured-img2"
                style={{ width: "100%", objectFit: "cover" }}
              />
              <Box className="overlay-content2">
                <Typography className="overlay-title2">
                  Partner With Us
                </Typography>
                <Typography className="overlay-subtitle2">
                  Showcase your brand to a creative, engaged audience. Let's collaborate to amplify your vision and connect with culture-driven innovators.
                </Typography>
                <button className="partner-btn">APPLY NOW</button>
              </Box>
            </CardActionArea>
          </Card>
        </Col>
      </Row>

      <Row className="px-5 mb-5">
        <Col md={6}>
          <Card className="featured-card3">
            <CardActionArea style={{ position: 'relative', backgroundColor: 'black', minHeight: '620px' }}>
              <Box className="black-overlay">
                <Typography variant='h4' style={{ fontSize: '60px' }} className='ww mb-4'>
                  Create Together
                </Typography>
                <Typography variant='h2' style={{ fontSize: '17px' }}>
                  Collaborate with us and bring bold, creative visions to life. Let's make something extraordinary.
                </Typography>
              </Box>
            </CardActionArea>
          </Card>
        </Col>
        <Col md={6}>
          <Card className="featured-card4">
            <CardActionArea style={{ position: 'relative', backgroundColor: 'black' }}>
              <CardMedia
                component="img"
                height="620"
                image="/public/createtogether.webp"
                alt="vv"
                className="featured-img3"
                style={{ width: "100%", objectFit: "cover" }}
              />
              <Box className="black-overlay">
              </Box>
            </CardActionArea>
          </Card>
        </Col>
      </Row>
    </div>
  )
}

export default FeaturedWriters;
