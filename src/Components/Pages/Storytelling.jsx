// Girlbig.js
import React from 'react';
import { Avatar, Typography, Box, Card, CardMedia, CardContent } from '@mui/material';
import { Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';   // ✅ for navigation
import './Storytelling.css'
const Storytelling = () => {
  const smallArticles = [
    {
      title: 'The Rise of Lo-Fi Music: A Soundtrack for Modern Life',
      category: 'CULTURE',
      readTime: '6 MIN READ',
      date: '12.10.23',
      image: '/girl with headphone.png',
      avatar: '/w2margot.png',
      link: '/post/girl',
    },
    {
      title: 'The Global Influence of Music: How Sounds Shape',
      category: 'CULTURE',
      readTime: '5 MIN READ',
      date: '12.04.23',
      image: '/girlbigsm2.png',
      avatar: '/w3victor.png',
      link: '/globalmusic',
    },
  ];

  return (
    <Box className="pt-5 px-5">
      <Typography variant="h5" fontWeight="bold" gutterBottom className="fs-6 text-secondary">
        CULTURE
      </Typography>

      <Typography fontWeight="500" gutterBottom className="w1">
        The New Age of Storytelling <br /> in Media
      </Typography>

      <Box sx={{ display: 'flex', alignItems: 'center', mt: 2, mb: 5, flexWrap: 'wrap' }}>
        <Avatar alt="Margot Wien" src="/w3victor.png" sx={{ width: 30, height: 30, mr: 1.5 }} />
        <Typography variant="body2" fontWeight="bold" sx={{ mr: 2 }}>
          VIKTOR LANGSTON
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mr: 2 }}>
          OCT 11, 2023
        </Typography>
        <Typography variant="body2" color="text.secondary">
          • 5 MIN READ
        </Typography>
      </Box>

      <Card className="featured-card mb-5">
        <CardMedia
          component="img"
          height="620"
          image="/girlbigsm1.png"
          alt="Lo-Fi Music"
          style={{ width: '100%', objectFit: 'cover' }}
        />
      </Card>

      <Typography fontWeight="500" gutterBottom className="f1 mb-4 text-center">
        In today’s fast-paced digital world, storytelling remains the cornerstone of cultural
        <br />preservation and evolution. From viral videos to long-form documentaries, new
        <br /> platforms are reshaping the way we share and consume cultural narratives.
      </Typography>

      <Typography fontWeight="500" gutterBottom className="w1 text-center">
        The Shift to Digital Storytelling
      </Typography>
      <Typography fontWeight="500" gutterBottom className="f1 mb-4 text-center">
        Traditional mediums like books and oral histories are being complemented—and
        <br />sometimes replaced—by digital tools. This shift is allowing diverse voices to be heard on
        <br /> a global scale.
      </Typography>
      <Typography fontWeight="500" gutterBottom className="w1 text-center">
        How Digital Tools are Transforming Storytelling:
      </Typography>

      <Typography fontWeight="500" gutterBottom className="w1 text-center">
        Key Characteristics of Lo-Fi:
      </Typography>
      <ul className="f1 mb-4 text-center">
        <strong>Social Media:</strong> Platforms like Instagram and TikTok amplify cultural moments with short, engaging stories. <br />
        <strong>Documentaries:</strong> Streaming services are showcasing powerful narratives, like the rise of street art or indigenous traditions. <br />
        <strong>Podcasts:</strong>Long-form audio discussions explore cultural themes with depth and nuance.. <br />
      </ul>

      <Typography fontWeight="500" gutterBottom className="f1 mb-4 text-center">
        “Cultural storytelling is no longer confined by geography—it’s a global conversation,” says media analyst Jonelle Baker.
      </Typography>

      <Typography fontWeight="500" gutterBottom className="w1 text-center">
        Examples of Modern Cultural Narratives
      </Typography>
      <ul className="f1 mb-4 text-center">
        <strong>The Rise of Street Art</strong> Once considered rebellious, street art has become a respected medium for political and cultural expression, with cities like Berlin and São Paulo acting as global hubs. <br />
        <strong>Reviving Lost Languages</strong> Digital platforms are being used to teach and preserve endangered languages, connecting communities worldwide. <br />
        <strong>Fashion as Identity</strong> Contemporary designers are weaving cultural heritage into their collections, celebrating diversity through textiles and patterns.
      </ul>

      <Typography fontWeight="500" gutterBottom className="w1 text-center">
        What Makes Cultural Storytelling So Impactful?
      </Typography>
      <ul className="f1 mb-4 text-center">
        <strong>Empathy:</strong>Personal stories help people understand and appreciate different perspectives. <br />
        <strong>Preservation:</strong> Documenting cultural practices ensures they aren’t lost over time. <br />
        <strong>Inspiration:</strong> Sharing these stories sparks creativity and innovation across art, design, and media.
      </ul>

      <Typography fontWeight="500" gutterBottom className="w1 text-center">
        A Framework for Cultural Storytelling
      </Typography>
      <ul className="f1 mb-4 text-center">
        <strong>Identify the Narrative:</strong>  Focus on a story that matters to the community or subject.<br />
        <strong>Leverage Visuals:</strong> Photography, video, and illustration enhance the emotional impact. <br />
        <strong>Engage the Audience:</strong>Interactive elements, like polls or live Q&A, can deepen engagement.
      </ul>

      <Typography fontWeight="500" gutterBottom className="w1 text-center">
        Looking Forward
      </Typography>
      <Typography fontWeight="500" gutterBottom className="f1 mb-4 text-center">
        As technology continues to evolve, cultural storytelling will only grow more dynamic.
        <br /> The key is balancing innovation with respect for the traditions and voices being shared.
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

export default Storytelling;
