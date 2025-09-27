// Girlbig.js
import React from 'react';
import { Avatar, Typography, Box, Card, CardMedia, CardContent } from '@mui/material';
import { Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import './Sound.css'
const Soundmain = () => {
  const smallArticles = [
    {
      title: 'The Minimalist Revolution in Digital Design',
      category: 'DESIGN',
      readTime: '7 MIN READ',
      date: '10.10.23',
      image: '/boy with hat.png',
      avatar: '/w2margot.png',
      link: '/post/boy',
    },
    {
      title: 'Designing for Cultural Impact: How Aesthetics Shape Society',
      category: 'DESIGN',
      readTime: '9 MIN READ',
      date: '5.10.23',
      image: '/boysm1.png',
      avatar: '/w3victor.png',
      link: '/aesthetics',
    },
  ];

  return (
    <Box className="pt-5 px-5">
      <Typography variant="h5" fontWeight="bold" gutterBottom className="fs-6 text-secondary">
        DESIGN
      </Typography>

      <Typography fontWeight="500" gutterBottom className="w1">
        The Visual Soundtrack: How Album<br />  Art Shapes Music Culture
      </Typography>

      <Box sx={{ display: 'flex', alignItems: 'center', mt: 2, mb: 5, flexWrap: 'wrap' }}>
        <Avatar alt="Margot Wien" src="/w3victor.png" sx={{ width: 30, height: 30, mr: 1.5 }} />
        <Typography variant="body2" fontWeight="bold" sx={{ mr: 2 }}>
          VIKTOR LANGSTON
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mr: 2 }}>
          OCT 03, 2023
        </Typography>
        <Typography variant="body2" color="text.secondary">
          • 7 MIN READ
        </Typography>
      </Box>

      <Card className="featured-card mb-5">
        <CardMedia
          component="img"
          height="620"
          image="/boysm2.png"
          alt="Lo-Fi Music"
          style={{ width: '100%', objectFit: 'cover' }}
        />
      </Card>

      <Typography fontWeight="500" gutterBottom className="f1 mb-4 text-center">
        Album art has always been a powerful companion to music, turning auditory
        <br />experiences into visual masterpieces. From iconic covers of the past to modern digital
        <br /> designs, the relationship between art and music continues to evolve.
      </Typography>

      <Typography fontWeight="500" gutterBottom className="w1 text-center">
        The Role of Album Art in Music
      </Typography>
      <Typography fontWeight="500" gutterBottom className="f1 mb-4 text-center">
        Album covers are more than just packaging—they’re a visual gateway to the music. A great design can:

      </Typography>


      <Typography fontWeight="500" gutterBottom className="f1 mb-4 text-center">
        “Album art is the silent first track of every album—it sets the mood before the music even begins,” says graphic designer Marcus Allen.
      </Typography>

      <Typography fontWeight="500" gutterBottom className="w1 text-center">
        Iconic Album Covers That Defined Eras
      </Typography>
      <ul className="f1 mb-4 text-center">
        <strong>The Beatles – Sgt. Pepper’s Lonely Hearts Club Band: </strong>A colorful, psychedelic collage that captured the spirit of the late 1960s.
        <br />
        <strong>Pink Floyd – The Dark Side of the Moon: </strong>  The minimalist prism design became a symbol of progressive rock and timeless creativity. <br />
        <strong>Kendrick Lamar – To Pimp a Butterfly:</strong>A striking black-and-white image that speaks volumes about power, race, and identity in modern America.
      </ul>

      <Typography fontWeight="500" gutterBottom className="w1 text-center">
        How Artists Collaborate with Designers
      </Typography>
      <ul className="f1 mb-4 text-center">
        <strong>Basquiat & Hip-Hop:</strong>Basquiat’s raw, expressive work heavily influenced the visual culture of 1980s rap.
        <br />
        <strong>Virgil Abloh & Kanye West:</strong>Abloh’s modern and minimal aesthetic shaped iconic covers for Kanye’s albums. <br />

      </ul>

      <Typography fontWeight="500" gutterBottom className="w1 text-center">
        The Evolution of Album Art in the Digital Age
      </Typography>
      <ul className="f1 mb-4 text-center">
        <strong>Animated Covers:  </strong> Spotify and Apple Music are embracing motion graphics to bring album art to life.   <br />

        <strong>Social Media Previews:</strong> Musicians tease artwork on platforms like Instagram, creating buzz before releases.
        <strong>Interactive Experiences: </strong> Some artists incorporate QR codes or augmented reality elements to engage fans.

        .<br />

      </ul>

      <Typography fontWeight="500" gutterBottom className="w1 text-center">
        The Future of Music and Visual Design
      </Typography>
      <ul className="f1 mb-4 text-center">
        <strong>NFTs:</strong>Album art is being reimagined as collectible digital assets. <br />
        <strong>Experiential Art:</strong>Artists are creating immersive gallery installations inspired by their music. <br />
        <strong>Collaborative Platforms:</strong> Tools like Canva and Figma allow musicians and designers to work together seamlessly.
      </ul>
      <Typography fontWeight="500" gutterBottom className="w1 text-center">
        Why Album Art Still Matters
      </Typography>
      <ul className="f1 mb-4 text-center">
        It’s a key part of storytelling, offering listeners another way to connect with the music.<br />
        It helps artists carve out a visual identity in a crowded market. <br />
        It celebrates the synergy of creative disciplines, where music and art amplify each other.
      </ul>

      <Typography fontWeight="500" gutterBottom className="w1 text-center">
        Final Thoughts
      </Typography>
      <Typography fontWeight="500" gutterBottom className="f1 mb-4 text-center">
        Whether it’s a classic LP cover or a digital masterpiece, album art continues to play a
        <br />central role in how we experience music. It’s proof that when art and music meet, the <br />
        results can be unforgettable.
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

export default Soundmain;