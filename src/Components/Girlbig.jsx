// Girlbig.js
import React from 'react';
import { Avatar, Typography, Box, Card, CardMedia, CardContent } from '@mui/material';
import { Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import './Girlbig.css';

const Girlbig = () => {
  const smallArticles = [
    {
      title: 'The New Age of Cultural Storytelling in Media',
      category: 'CULTURE',
      readTime: '5 MIN READ',
      date: '12.04.23',
      image: '/girlbigsm1.png',
      avatar: '/w3victor.png',
      link: '/storytelling',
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
        The Rise of Lo-Fi Music: <br /> A Soundtrack for Modern Life
      </Typography>

      <Box sx={{ display: 'flex', alignItems: 'center', mt: 2, mb: 5, flexWrap: 'wrap' }}>
        <Avatar alt="Margot Wien" src="/w2margot.png" sx={{ width: 30, height: 30, mr: 1.5 }} />
        <Typography variant="body2" fontWeight="bold" sx={{ mr: 2 }}>
          MARGOT WREN
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mr: 2 }}>
          OCT 12, 2021
        </Typography>
        <Typography variant="body2" color="text.secondary">
          • 6 MIN READ
        </Typography>
      </Box>

      <Card className="featured-card mb-5">
        <CardMedia
          component="img"
          height="620"
          image="/girl with headphone.png"
          alt="Lo-Fi Music"
          style={{ width: '100%', objectFit: 'cover' }}
        />
      </Card>

      <Typography fontWeight="500" gutterBottom className="f1 mb-4 text-center">
        Lo-fi music has exploded in popularity in recent years, becoming the go-to genre for
        <br /> focus, relaxation, and creativity. But what makes this mellow, nostalgic sound so
        <br /> compelling?
      </Typography>

      <Typography fontWeight="500" gutterBottom className="w1 text-center">
        What is Lo-Fi Music?
      </Typography>
      <Typography fontWeight="500" gutterBottom className="f1 mb-4 text-center">
        Lo-fi, short for "low fidelity," refers to music that embraces imperfections—static, hums,
        <br /> and raw sound quality are part of its charm. Originating from bedroom producers, it’s
        <br /> now a global phenomenon.
      </Typography>

      <Typography fontWeight="500" gutterBottom className="w1 text-center">
        Key Characteristics of Lo-Fi:
      </Typography>
      <ul className="f1 mb-4 text-center">
        <strong>Relaxed Beats:</strong> Jazzy chords and hip-hop rhythms. <br />
        <strong>Nostalgic Samples:</strong> Old records, nature, and ambient sounds. <br />
        <strong>Instrumental Focus:</strong> Minimal vocals, ideal for background listening. <br />
      </ul>

      <Typography fontWeight="500" gutterBottom className="f1 mb-4 text-center">
        “Lo-fi isn’t just music—it’s a mood. It’s about finding beauty in the imperfections,”
        explains producer Miles Carter.
      </Typography>

      <Typography fontWeight="500" gutterBottom className="w1 text-center">
        Why is Lo-Fi So Popular?
      </Typography>
      <ul className="f1 mb-4 text-center">
        <strong>Focus and Productivity:</strong> Lo-fi playlists help enhance concentration. <br />
        <strong>Aesthetic Appeal:</strong> Retro visuals and nostalgic vibes resonate with youth. <br />
        <strong>Accessibility:</strong> Anyone can produce lo-fi with basic tools.
      </ul>

      <Typography fontWeight="500" gutterBottom className="w1 text-center">
        How Lo-Fi is Influencing Culture
      </Typography>
      <ul className="f1 mb-4 text-center">
        <strong>Design:</strong> Minimalist, nostalgic branding. <br />
        <strong>Art:</strong> Visual storytelling through animation and illustration <br />
        <strong>Lifestyle:</strong> Mindfulness and self-care themes.
      </ul>

      <Typography fontWeight="500" gutterBottom className="w1 text-center">
        A Playlist for Modern Life
      </Typography>
      <ul className="f1 mb-4 text-center">
        <strong>"Rainy nights"</strong> by chillhop beats <br />
        <strong>"Late Night Drive"</strong> by chillhop beats <br />
        <strong>"Daydreaming"</strong> by chillhop beats
      </ul>

      <Typography fontWeight="500" gutterBottom className="w1 text-center">
        Final thoughts
      </Typography>
      <Typography fontWeight="500" gutterBottom className="f1 mb-4 text-center">
        As life grows increasingly fast-paced, lo-fi music offers an antidote: a space to breathe,
        <br /> focus, and embrace the imperfect. It’s more than a genre—it’s a cultural movement.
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

export default Girlbig;
