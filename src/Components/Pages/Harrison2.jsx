// Girlbig.js
import React from 'react';
import { Avatar, Typography, Box, Card, CardMedia, CardContent } from '@mui/material';
import { Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import './Sound.css'
const Harrison2 = () => {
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
        ART
      </Typography>

      <Typography fontWeight="500" gutterBottom className="w1">
        Living Artfully: How to Bring <br />  Creativity Into Everyday Life
      </Typography>

      <Box sx={{ display: 'flex', alignItems: 'center', mt: 2, mb: 5, flexWrap: 'wrap' }}>
        <Avatar alt="Margot Wien" src="/w1harrison.png" sx={{ width: 30, height: 30, mr: 1.5 }} />
        <Typography variant="body2" fontWeight="bold" sx={{ mr: 2 }}>
          HARRISON COLE
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mr: 2 }}>
          OCT 01, 2023
        </Typography>
        <Typography variant="body2" color="text.secondary">
          • 7 MIN READ
        </Typography>
      </Box>

      <Card className="featured-card mb-5">
        <CardMedia
          component="img"
          height="620"
          image="/balls.png"
          alt="Lo-Fi Music"
          style={{ width: '100%', objectFit: 'cover' }}
        />
      </Card>

      <Typography fontWeight="500" gutterBottom className="f1 mb-4 text-center">
        Art isn’t confined to galleries or museums—it can be a part of how we live every day. By
        <br />integrating creativity into our routines, we can transform the ordinary into the
        <br /> extraordinary and make our lifestyles a reflection of our artistic sensibilities.
      </Typography>

      <Typography fontWeight="500" gutterBottom className="w1 text-center">
        What Does It Mean to Live Artfully?
      </Typography>
      <Typography fontWeight="500" gutterBottom className="f1 mb-4 text-center">
        Living artfully means approaching life with creativity and intention. It’s about seeing <br />
        beauty in the small things, experimenting with ideas, and turning daily activities into opportunities for self-expression.

      </Typography>
      <Typography fontWeight="500" gutterBottom className="w1 text-center">
        Key Elements of an Artful Lifestyle:      </Typography>
      <ul className="f1 mb-4 text-center">
        <strong>Creative Spaces: </strong> Curate your home or workspace with art and design that inspires you.
        <br />
        <strong>Personal Expression: </strong>   From clothing to journaling, find ways to showcase your unique style. <br />
        <strong>Mindful Practices:</strong> Approach daily tasks—like cooking or gardening—as creative acts
      </ul>


      <Typography fontWeight="500" gutterBottom className="f1 mb-4 text-center">
        “Art isn’t just something we admire; it’s something we live. Every choice, every detail, can be an act of creativity,” says lifestyle coach Elena Vargas.      </Typography>

      <Typography fontWeight="500" gutterBottom className="w1 text-center">
        Simple Ways to Bring Art Into Your Life      </Typography>
      <ul className="f1 mb-4 
      text-center">
        <strong>Decorate with Local Art:</strong>Support local artists by incorporating their work into your home. It’s a great way to personalize your space and celebrate your community.
        <br />
        <strong>Experiment with DIY Projects: </strong> Try your hand at painting, pottery, or even customizing old furniture. The process is as rewarding as the result.<br />
        <strong>Create a Morning Ritual:</strong>Dedicate 10 minutes each morning to a creative practice, like sketching, writing, or playing music.
      </ul>

      <Typography fontWeight="500" gutterBottom className="w1 text-center">
        Everyday Activities as Art
      </Typography>
      <ul className="f1 mb-4 text-center">
        <strong>Cooking:</strong>Treat your meals as a canvas, experimenting with presentation and flavor combinations.

        <br />
        <strong>Fashion:</strong> Use your wardrobe to express your mood or tell a story<br />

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
        Living artfully isn’t about perfection—it’s about perspective. By treating life as a canvas        <br />and infusing creativity into the everyday, you can cultivate a richer, more meaningful existence that reflects your unique vision.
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

export default Harrison2;