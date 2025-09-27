import React from 'react';
import { Row, Col } from 'react-bootstrap';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Avatar from '@mui/material/Avatar';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import { Link } from 'react-router-dom';
import './ArtPage.css';

const cardData = [
  {
    image: '/fpart.png',
    avatar: '/w1harrison.png',
    title: 'ART | 6 MIN READ | 8.10.23',
    body: 'The Intersection of Art and Culture: How Creativity Shapes Identity',
    link:'/art1'
  },
  {
    image: '/fpculture.png',
    avatar: '/w2margot.png',
    title: 'ART | 5 MIN READ | 6.10.23',
    body: 'The Fusion of Art and Design: Where Function Meets Expression',
    link:'/art2'
  },
  {
    image: '/balls.png',
    avatar: '/w1harrison.png',
    title: 'ART | 7 MIN READ | 1.10.23',
    body: 'Living Artfully: How Creativity Into Everyday Life and Society now',
    link:'/art3'
  },
  {
    image: '/vision.png',
    avatar: '/w2margot.png',
    title: 'ART | 4 MIN READ | 1.7.23',
    body: 'The Revival of Analog Art in a Digital World',
    link:'/art4'
  }
];

function ArtPage() {
  return (
    <div className="px-3 py-5">
      <Typography className="mainhead mb-4">
        Posts in <img src="/fpart.png" alt="Art" className="inline-img rounded-4" /> Art
      </Typography>

      <Row className="g-4">
        {cardData.map((card, idx) => (
          <Col key={idx} xs={12} sm={6} md={4}>
            <Link to={card.link} style={{ textDecoration: 'none' }}>
              <Card className="custom-card rounded-4 mx-auto">
                <div className="card-media-wrapper">
                  <CardMedia
                    component="img"
                    height="250"
                    image={card.image}
                    alt={card.title}
                    className="card-img"
                  />
                </div>
                <CardContent
                  className="card-content p-5"
                  sx={{ backgroundColor: 'black', color: 'white' }}
                >
                  <div className="avatar-title">
                    <Avatar src={card.avatar} alt={card.title} />
                    <Typography variant="body2" className="card-title">
                      {card.title}
                    </Typography>
                  </div>
                  <Typography variant="h5" className="card-body">
                    {card.body}
                  </Typography>
                </CardContent>
              </Card>
            </Link>
          </Col>
        ))}
      </Row>

      <Box className="mt-5">
        <div className="stay-inspired-container">
          <div className="stay-inspired-box">
            <div className="stay-inspired-text">
              <h2>Stay Inspired</h2>
              <p>
                Join for exclusive insights, curated stories, and creative inspiration.
              </p>
              <form className="stay-inspired-form">
                <input
                  type="email"
                  placeholder="Email Address"
                  className="email-input"
                />
                <button type="submit" className="submit-btn">
                  SUBMIT
                </button>
              </form>
              <small>• We’ll never sell your data</small>
            </div>
            <div className="stay-inspired-image">
              <img
                src="/public/stayinspired.webp"
                alt="abstract design"
              />
            </div>
          </div>
        </div>
      </Box>
    </div>
  );
}

export default ArtPage;
