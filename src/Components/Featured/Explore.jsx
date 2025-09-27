import React, { useState, useEffect } from 'react';
import { Row, Col, Button } from 'react-bootstrap';
import Card from '@mui/material/Card';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import CardActionArea from '@mui/material/CardActionArea';
import Box from '@mui/material/Box';
import { useNavigate } from 'react-router-dom';
import './Explore.css';

const explore = [
  { name: "Art", image: "/fpart.png", link: "/artpage" },
  { name: "Culture", image: "/fpculture.png", link: "/culture" },
  { name: "Design", image: "/fpdesign.png", link: "/design" },
  { name: "Lifestyle", image: "/fplifestyle.png", link: "/lifestyle" }
];

function Explore() {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (hoveredIndex !== null) {
      console.log(`Hovered card: ${explore[hoveredIndex].name}`);
    }
  }, [hoveredIndex]);

  return (
    <div className="explore-container">
      <p className="fs-1 fw-semibold mainhead">Explore More</p>

      <Row className="px-5 justify-content-center mb-5">
        {explore.map((item, idx) => (
          <Col md={3} key={item.name} className='mb-4'>
            <Card
              className="explore-card"
              onMouseEnter={() => setHoveredIndex(idx)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <CardActionArea 
                style={{ position: 'relative' }}
                onClick={() => navigate(item.link)}
              >
                <CardMedia
                  component="img"
                  height="520"
                  image={item.image}
                  alt={item.name}
                  className="explore-img"
                />
                <Box className="explore-overlay">
                  <Typography variant="h6" className="explore-title">
                    {item.name}
                  </Typography>
                </Box>
              </CardActionArea>
            </Card>
          </Col>
        ))}
      </Row>

      <Row className="px-5 mb-5">
        <Col md={6}>
          <Card className="featured-card3">
            <CardActionArea 
              style={{ position: 'relative', backgroundColor: 'black', minHeight: '620px' }}
            >
              <Box className="black-overlay d-flex flex-column justify-content-center p-4">
                <Typography variant='h4' className='ww mb-4'>
                  Who We Are
                </Typography>
                <Typography variant='body1' className="mb-4">
                  At the intersection of creativity and culture, we craft spaces that inspire and connect. Learn more about our vision, our story, and the people behind the work.
                </Typography>

                <Button 
                  variant="light" 
                  className="learn-more-btn fw-semibold"
                  onClick={() => navigate("/about")}
                >
                  About Us →
                </Button>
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
                image="/life1.png"
                alt="vv"
                className="featured-img3"
              />
              <Box className="black-overlay"></Box>
            </CardActionArea>
          </Card>
        </Col>
      </Row>
    </div>
  );
}

export default Explore;
