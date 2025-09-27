
import React from 'react';
import { Avatar, Typography, Box, Card, CardMedia, CardContent } from '@mui/material';
import { Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';  
import './Boybig.css';

const BoyBig = () => {
  const smallArticles = [
    {
      title: 'Design for Cultural Impact: How Aesthetics Shape Society',
      category: 'DESIGN',
      readTime: '9 MIN READ',
      date: '5.10.23',
      image: '/boysm1.png',  
      avatar: '/w3victor.png',
      link: '/aesthetics'
    },
    {
      title: 'The Visual Soundtrack: Exploring the Intersection of Music and Design',
      category: 'CULTURE',
      readTime: '7 MIN READ',
      date: '3.10.23',
      image: '/boysm2.png', 
      avatar: '/w3victor.png',
      link: '/sound'
    },
  ];

  return (
    <Box className="pt-5 px-5">
      <Typography variant="h5" fontWeight="bold" gutterBottom className="fs-6 text-secondary">
        DESIGN
      </Typography>

      <Typography fontWeight="500" gutterBottom className="w1">
        The Minimalist Revolution in Digital <br /> Design
      </Typography>

      <Box sx={{ display: 'flex', alignItems: 'center', mt: 2, mb: 5, flexWrap: 'wrap' }}>
        <Avatar alt="Victor" src="/w3victor.png" sx={{ width: 30, height: 30, mr: 1.5 }} />
        <Typography variant="body2" fontWeight="bold" sx={{ mr: 2 }}>
          VICTOR
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mr: 2 }}>
          OCT 10, 2023
        </Typography>
        <Typography variant="body2" color="text.secondary">
          • 7 MIN READ
        </Typography>
      </Box>

      <Card className="featured-card mb-5">
        <CardMedia
          component="img"
          height="620"
          image="/boy with hat.png"  
          alt="Minimalism in design"
          style={{ width: '100%', objectFit: 'cover' }}
        />
      </Card>

      <Typography fontWeight="500" gutterBottom className="f1 mb-4 text-center">
        Minimalism has evolved from a niche trend to a dominant force in the world of digital
        design. From websites to apps, its clean and functional approach is shaping the way we
        interact with technology.
      </Typography>

      <Typography fontWeight="500" gutterBottom className="w1 text-center">
        What is Minimalist Design?
      </Typography>
      <Typography fontWeight="500" gutterBottom className="f1 mb-4 text-center">
        Minimalist design is all about simplicity and clarity. It focuses on removing unnecessary
        elements, allowing the core content to take center stage.
      </Typography>

      <Typography fontWeight="500" gutterBottom className="w1 text-center">
        Core Principles of Minimalism:
      </Typography>
      <ul className="f1 mb-4 text-center">
        <strong>Whitespace:</strong> Generous use of empty space to emphasize key elements.
        <strong>Typography:</strong> Clean, sans-serif fonts with a focus on readability.
        <strong>Limited Color Palettes:</strong> Neutral tones, accent colors, and monochromatic schemes.
      </ul>

      <Typography fontWeight="500" gutterBottom className="f1 mb-4 text-center">
        “Minimalism isn’t just about less—it’s about making every element count,” says digital designer Clara Nguyen.
      </Typography>

      <Typography fontWeight="500" gutterBottom className="w1 text-center">
        Why Minimalism Works in Digital Design
      </Typography>
      <ul className="f1 mb-4 text-center">
        <strong>Enhanced Usability:</strong> Minimalism reduces distractions, helping users navigate interfaces more intuitively.
        <strong>Faster Load Times:</strong> Fewer design elements mean lighter files, resulting in faster website and app performance.
<strong>A Timeless Aesthetic:</strong> Minimalist designs age well and remain relevant in a world of ever-changing trends.
      </ul>

      <Typography fontWeight="500" gutterBottom className="w1 text-center">
        Examples of Minimalism in Action
      </Typography>
      <ul className="f1 mb-4 text-center">
        <strong>Apple’s Website:</strong> Simple, bold imagery paired with concise text creates a seamless user experience.
        <strong>Google Search:</strong> Its uncluttered interface is the ultimate example of function-driven design.
        <strong>Portfolio Websites:</strong> Creatives use minimal layouts to showcase work without distractions.
      </ul>

      <Typography fontWeight="500" gutterBottom className="w1 text-center">
        How to Incorporate Minimalism in Your Projects
      </Typography>
      <ul className="f1 mb-4 text-center">
        <strong>Start with a Strong Grid:</strong> Grids create structure and balance in your layout.
        <strong>Focus on Functionality:</strong> Every element should serve a purpose—if it doesn’t, remove it.
<strong>Use Whitespace Wisely:</strong> Whitespace isn’t empty—it’s active space that guides the user’s focus.
      </ul>

      <Typography fontWeight="500" gutterBottom className="w1 text-center">
        The Bottom Line
      </Typography>
      <Typography fontWeight="500" gutterBottom className="f1 mb-4 text-center">
        Minimalist design isn’t just a trend—it’s a mindset. By focusing on clarity and
        functionality, designers can create impactful, user-friendly experiences that stand the test of time.
      </Typography>

      <Row className="g-4 mt-5 mb-4 justify-content-center">
        {smallArticles.map((article, index) => (
          <Col md={7} key={index}>
            <Link to={article.link} style={{ textDecoration: 'none' }}>
              <Card className="article-card h-90 d-flex rounded-4">
                <CardMedia
                  component="img"
                  height="180"
                  image={article.image}
                  alt={article.title}
                  className="www"
                />
                <CardContent
                  className="ss"
                  sx={{ backgroundColor: 'black', color: 'white', width: '100%' }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                    <Avatar alt="Author" src={article.avatar} sx={{ width: 40, height: 40, mr: 2 }} />
                    <Typography variant="body2" className="text-secondary">
                      {article.category} • {article.readTime} | {article.date}
                    </Typography>
                  </Box>
                  <Typography variant="h6" className="fs-3">
                    {article.title}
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

export default BoyBig;
