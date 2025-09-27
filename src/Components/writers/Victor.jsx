import React from "react";
import { Typography, Box, Card, CardMedia, CardContent, Avatar } from "@mui/material";
import { Row, Col } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import './Victor.css';

const Victor = () => {
  const navigate = useNavigate();

  const articles = [
    {
      title: 'The New Age of Cultural Storytelling in Media',
      category: 'CULTURE',
      readTime: '5 MIN READ',
      date: '11.10.23',
      image: 'public/girlbigsm1.png',
      avatar: '/w3victor.png',
      path: '/storytelling',
    },
    {
      title: 'The Minimalist Revolution in Digital Design',
      category: 'Culture',
      readTime: '7 MIN READ',
      date: '10.10.23',
      image: '/victorsm.png',
      avatar: '/w3victor.png',
      path: '/slow',
    },
  ];

  return (
    <Box className="victor-container" style={{ padding: "50px 20px" }}>
      <Row className="g-4 align-items-start">
        <Col xs={12} md={6} className="hero-image-col">
          <div className="image-container">
            <img
              src="/w3victor.png"
              alt="Victor Langston"
              className="hero-image"
            />
          </div>
        </Col>
        <Col xs={12} md={6}>
          <Typography variant="h1" gutterBottom className="semibold head hero-title">
            Victor Langston
          </Typography>
          <Typography variant="h6" gutterBottom className="hero-text">
            Victor Langston is a music and lifestyle writer with an ear for the underground and a love for emerging cultural movements. From dissecting the latest sounds in experimental music to highlighting the connections between style and self-expression, Clara’s writing is vibrant, dynamic, and unapologetically authentic. Her voice amplifies the stories of those reshaping the creative landscape.
          </Typography>

          <Typography variant="h3" gutterBottom className="semibold head mt-4 mb-4">
            Recent Articles:
          </Typography>

          {articles.map((article, index) => (
            <Card className="article-card h-100 d-flex rounded-4 my-3 article-card-responsive" key={index}>
              <CardMedia
                component="img"
                height="180"
                image={article.image}
                alt={article.title}
                onClick={() => navigate(article.path)}
                style={{ cursor: 'pointer' }}
              />
              <CardContent className="s semi-bold" sx={{ width: '100%', backgroundColor:'black', color:'white' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                  <Avatar alt="Author" src={article.avatar} sx={{ width: 30, height: 30, mr: 1 }} />
                  <Typography variant="body2">
                    {article.category} • {article.readTime} | {article.date}
                  </Typography>
                </Box>
                <Typography variant="body1" sx={{ fontSize: '1.4rem' }}>
                  {article.title}
                </Typography>
              </CardContent>
            </Card>
          ))}
        </Col>
      </Row>

      <Box className="mt-5">
        <div className="stay-inspired-container">
          <div className="stay-inspired-box">
            <div className="stay-inspired-text">
              <h2>Stay Inspired</h2>
              <p>Join for exclusive insights, curated stories, and creative inspiration.</p>
              <form className="stay-inspired-form">
                <input type="email" placeholder="Email Address" className="email-input" />
                <button type="submit" className="submit-btn">SUBMIT</button>
              </form>
              <small>• We’ll never sell your data</small>
            </div>
            <div className="stay-inspired-image">
              <img src="/stayinspired.webp" alt="abstract design" />
            </div>
          </div>
        </div>
      </Box>
    </Box>
  );
};

export default Victor;
