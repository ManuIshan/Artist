// Girlbig.js
import React from 'react';
import { Avatar, Typography, Box, Card, CardMedia, CardContent } from '@mui/material';
import { Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import './Sound.css'
const Slow = () => {
  const smallArticles = [
    {
      title: 'Design for Cultural Impact: How Aesthetics Shape Society',
      category: 'DESIGN',
      readTime: '8 MIN READ',
      date: '1.10.23',
      image: '/fpart.png',
      avatar: '/w1harrison.png',
      link: '/harrison1',
    },
  ];

  return (
    <Box className="pt-5 px-5">
      <Typography variant="h5" fontWeight="bold" gutterBottom className="fs-6 text-secondary">
        LIFESTYLE
      </Typography>

      <Typography fontWeight="500" gutterBottom className="w1">
        Slow Travel: A Cultural Movement<br />  Redefining Exploration
      </Typography>

      <Box sx={{ display: 'flex', alignItems: 'center', mt: 2, mb: 5, flexWrap: 'wrap' }}>
        <Avatar alt="Margot Wien" src="/w1harrison.png" sx={{ width: 30, height: 30, mr: 1.5 }} />
        <Typography variant="body2" fontWeight="bold" sx={{ mr: 2 }}>
          VICTOR LANGSTON
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mr: 2 }}>
          OCT 07, 2023
        </Typography>
        <Typography variant="body2" color="text.secondary">
          • 7 MIN READ
        </Typography>
      </Box>

      <Card className="featured-card mb-5">
        <CardMedia
          component="img"
          height="620"
          image="/victorsm.png"
          alt="Lo-Fi Music"
          style={{ width: '100%', objectFit: 'cover' }}
        />
      </Card>

      <Typography fontWeight="500" gutterBottom className="f1 mb-4 text-center">
        In an age where quick getaways and packed itineraries dominate travel, a quieter
        <br />movement is taking hold: slow travel. This approach emphasizes quality over quantity,
        <br /> encouraging travelers to deeply engage with the places they visit.
      </Typography>

      <Typography fontWeight="500" gutterBottom className="w1 text-center">
        What is Slow Travel?
      </Typography>
      <Typography fontWeight="500" gutterBottom className="f1 mb-4 text-center">
        Slow travel is all about immersion—spending more time in fewer places to truly<br />
        experience the local culture, people, and environment. It’s a rejection of the “bucket list” mentality in favor of meaningful connections.

      </Typography>
      <Typography fontWeight="500" gutterBottom className="w1 text-center">
        Key Principles of Slow Travel:     </Typography>
      <ul className="f1 mb-4 text-center">
        <strong>Connection: </strong>Building relationships with locals and learning their traditions.
        <br />
        <strong>Sustainability:</strong>   Traveling in a way that minimizes environmental impact. <br />
        <strong>Pacing:</strong>Allowing yourself the time to explore without rushing.
      </ul>


      <Typography fontWeight="500" gutterBottom className="f1 mb-4 text-center">
        “Slow travel teaches you to see the world not just as a tourist, but as a participant,” says travel writer Lila Morales.     </Typography>

      <Typography fontWeight="500" gutterBottom className="w1 text-center">
        Benefits of Slow Travel     </Typography>
      <ul className="f1 mb-4 
      text-center">
        <strong>Cultural Immersion:</strong>Staying in one place for an extended period allows you to uncover the nuances of local life—be it through food, language, or daily rituals.
        <br />
        <strong>Lower Stress: </strong> Forget cramming multiple destinations into a single trip. Slow travel is about savoring the journey, not just the destination.<br />
        <strong>Eco-Conscious Exploration:</strong>Taking fewer flights, using public transportation, and supporting local businesses align with sustainable travel practices.
      </ul>

      <Typography fontWeight="500" gutterBottom className="w1 text-center">
        How to Embrace Slow Travel
      </Typography>
      <ul className="f1 mb-4 text-center">
        <strong>Choose Your Destination Wisely:</strong>Opt for places rich in culture and experiences, like small villages or historic cities.

        <br />
        <strong>Stay Local:</strong> Skip big hotels in favor of homestays, guesthouses, or Airbnbs hosted by locals.<br />

      </ul>

      <Typography fontWeight="500" gutterBottom className="w1 text-center">
        Living Artfully in the Modern World      </Typography>
      <ul className="f1 mb-4 text-center">
        While fast-paced lifestyles can make it hard to slow down and create, small changes can have a big impact. Turn off your phone, carve out time for hobbies, and surround yourself with beauty.


        .<br />

      </ul>



      <Typography fontWeight="500" gutterBottom className="w1 text-center">
        Final Thoughts
      </Typography>
      <Typography fontWeight="500" gutterBottom className="f1 mb-4 text-center">
        Slow travel is more than just a way to see the world—it’s a way to appreciate it. By       <br />prioritizing meaningful experiences over rushed itineraries, you can create memories that last a lifetime while supporting local communities and cultures.
      </Typography>

      <Row className="g-4 mt-5 justify-content-center">
        {smallArticles.map((article, index) => (
          <Col md={7} key={index}>
            <Link to={article.link} style={{ textDecoration: 'none' }}>
              <Card className="article-card h-90 d-flex rounded-4">
                <CardMedia
                  component="img"
                  height="200"
                  image={article.image}
                  alt={article.title}
                  className="www"
                />
                <CardContent
                  className="ss"
                  sx={{ backgroundColor: 'black', color: 'white', width: '100%' }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                    <Avatar
                      alt="Author"
                      src={article.avatar}
                      sx={{ width: 40, height: 40, mr: 2 }}
                    />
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

      <Box className="stay-inspired-section">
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

export default Slow;