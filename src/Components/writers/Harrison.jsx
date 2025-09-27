import React from "react";
import { Typography, Box, Card, CardMedia, CardContent, Avatar } from "@mui/material";
import { Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import './Harrison.css';

const Harrison = () => {
  const articles = [
    {
      title: 'Design for Cultural Impact: How Aesthetics Shape Society',
      category: 'DESIGN',
      readTime: '9 MIN READ',
      date: '5.10.23',
      image: 'harrisonsm1.png',
      avatar: '/w1harrison.png',
      link: '/harrison1'
    },
    {
      title: 'The Visual Soundtrack: Exploring the Intersection of Music and Design',
      category: 'Culture',
      readTime: '7 MIN READ',
      date: '3.10.23',
      image: 'harriosn sm2.png',
      avatar: '/w1harrison.png',
      link: '/harrison2'
    },
  ];

  return (
    <Box style={{ padding: "50px 20px" }}>
      <Row className="g-4 align-items-start">
        <Col md={6}>
          <div className="image-container">
            <img
              src="/harrison big.png"
              alt="Harrison Cole"
              className="harrison-img"
            />
          </div>
        </Col>

        <Col md={6}>
          <Typography variant="h1" gutterBottom className="semibold head">
            Harrison Cole
          </Typography>
          <Typography variant="h6" gutterBottom style={{ lineHeight: 1.7 }}>
            Harrison Cole is a cultural storyteller with a passion for uncovering the human narratives behind art and design. With a background in modern art history and years spent curating exhibitions, he weaves thoughtful analysis with evocative prose. His work explores the emotional resonance of creativity, celebrating the intersection of the traditional and the avant-garde.
          </Typography>

          <Typography variant="h3" gutterBottom className="semibold head mt-4 mb-4">
            Recent Articles:
          </Typography>

          {articles.map((article, index) => (
            <Link to={article.link} style={{ textDecoration: 'none' }} key={index}>
              <Card className="article-card h-100 d-flex rounded-4 my-3">
                <CardMedia
                  component="img"
                  height="180"
                  image={article.image}
                  alt={article.title}
                />
                <CardContent className=" s semi-bold " sx={{ width: '140%', backgroundColor: 'black', color: 'white' }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                    <Avatar alt="Author" src={article.avatar} sx={{ width: 30, height: 30, mr: 1 }} />
                    <Typography variant="body2">
                      {article.category} • {article.readTime} | {article.date}
                    </Typography>
                  </Box>
                  <Typography variant="bo" className="" sx={{ fontSize: '1.4rem' }}>
                    {article.title}
                  </Typography>
                </CardContent>
              </Card>
            </Link>
          ))}
        </Col>
      </Row>
      <Box className="mt-5">
        <div className="stay-inspired-container">
          <div className="stay-inspired-box">
            <div className="stay-inspired-text">
              <h2>Stay Inspired</h2>
              <p>
                Join for exclusive insights, curated stories, and creative
                inspiration.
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
    </Box>
  );
};

export default Harrison;
