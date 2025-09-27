import React from "react";
import { Typography, Box, Card, CardMedia, CardContent, Avatar } from "@mui/material";
import { Row, Col } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const Margot = () => {
  const navigate = useNavigate();

  const articles = [
    {
      title: 'The Rise of Lo-Fi Music: A Soundtrack for Modern Life',
      category: 'CULTURE',
      readTime: '6 MIN READ',
      date: '12.10.23',
      image: 'public/girl with headphone.png',
      avatar: '/w2margot.png',
      path: '/post/girl',
    },
    {
      title: 'The Minimalist Revolution in Digital Design',
      category: 'Culture',
      readTime: '7 MIN READ',
      date: '10.10.23',
      image: '/boy with hat.png',
      avatar: '/w2margot.png',
      path: '/post/boy',
    },
  ];

  return (
    <Box style={{ padding: "50px 20px" }}>
      <Row className="g-4 align-items-start">
        <Col md={6}>
          <div className="image-container">
            <img
              src="/w2margot.png"
              alt="Margot Wren"
              className="harrison-img"
            />
          </div>
        </Col>

        <Col md={6}>
          <Typography variant="h1" gutterBottom className="semibold head">
            Margot Wren
          </Typography>
          <Typography variant="h6" gutterBottom style={{ lineHeight: 1.7 }}>
            Margot Wren is a writer and creative strategist whose words bring concepts to life.
            With a background in architecture and an eye for design, Elias examines the ways form and function shape culture.  With a background in architecture and an eye for design, Elias examines the ways form and function shape culture      With a background in architecture and an eye for design.
          </Typography>

          <Typography variant="h3" gutterBottom className="semibold head mt-4 mb-4">
            Recent Articles:
          </Typography>

          {articles.map((article, index) => (
            <Card className="article-card h-100 d-flex rounded-4 my-3" key={index}>
              <CardMedia
                component="img"
                height="180"
                image={article.image}
                alt={article.title}
                onClick={() => navigate(article.path)}
                style={{ cursor: 'pointer' }}
              />
              <CardContent className="s semi-bold" sx={{ width: '100%', backgroundColor: 'black', color: 'white' }}>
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

export default Margot;
