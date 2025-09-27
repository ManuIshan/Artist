// Girlbig.js
import React from 'react';
import { Avatar, Typography, Box, Card, CardMedia, CardContent } from '@mui/material';
import { Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import './GlobalMusic.css'
const GlobalMusic = () => {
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
      title: 'The New Age of Cultural Storytelling in Media',
      category: 'CULTURE',
      readTime: '5 MIN READ',
      date: '11.10.23',
      image: '/girlbigsm1.png',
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
        The Global Influence of Music: How <br />  Sounds Shape
      </Typography>

      <Box sx={{ display: 'flex', alignItems: 'center', mt: 2, mb: 5, flexWrap: 'wrap' }}>
        <Avatar alt="Margot Wien" src="/w3victor.png" sx={{ width: 30, height: 30, mr: 1.5 }} />
        <Typography variant="body2" fontWeight="bold" sx={{ mr: 2 }}>
          VIKTOR LANGSTON
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mr: 2 }}>
          OCT 02, 2023
        </Typography>
        <Typography variant="body2" color="text.secondary">
          • 5 MIN READ
        </Typography>
      </Box>

      <Card className="featured-card mb-5">
        <CardMedia
          component="img"
          height="620"
          image="/girlbigsm2.png"
          alt="Lo-Fi Music"
          style={{ width: '100%', objectFit: 'cover' }}
        />
      </Card>

      <Typography fontWeight="500" gutterBottom className="f1 mb-4 text-center">
        Music is one of the most powerful cultural forces in the world. It transcends language,
        <br />connects people across borders, and becomes a vehicle for stories, traditions, and
        <br /> emotions. From Afrobeat to K-pop, the global exchange of sounds has never been more dynamic.
      </Typography>

      <Typography fontWeight="500" gutterBottom className="w1 text-center">
        How Music Reflects Culture
      </Typography>
      <Typography fontWeight="500" gutterBottom className="f1 mb-4 text-center">
        Music is a mirror of the society it comes from, capturing the spirit of the times. Through
        <br />lyrics, rhythms, and styles, it preserves history and tells the stories of communities.

      </Typography>
      <Typography fontWeight="500" gutterBottom className="w1 text-center">
        Examples of Music as Cultural Reflection:
      </Typography>


      <ul className="f1 mb-4 text-center">
        <strong>Hip-Hop:</strong> Originating in the Bronx, hip-hop became a voice for marginalized communities, addressing social and political issues. <br />
        <strong>Fado Music:</strong>  This Portuguese genre reflects themes of longing and nostalgia, deeply rooted in the country’s identity. <br />
        <strong>Reggae:</strong>Born in Jamaica, reggae carries messages of peace, resistance, and cultural pride <br />
      </ul>

      <Typography fontWeight="500" gutterBottom className="f1 mb-4 text-center">
        “Music is the soul of culture—it captures what words alone cannot express,” says ethnomusicologist Daniel Arora.

      </Typography>

      <Typography fontWeight="500" gutterBottom className="w1 text-center">
        Music as a Global Connector
      </Typography>
      <ul className="f1 mb-4 text-center">
        <strong>Collaborations:</strong> Artists from different countries are blending styles, creating new genres like reggaeton and afro-fusion. <br />
        <strong>Streaming Platforms:</strong>  Services like Spotify and YouTube expose listeners to global music scenes with just a click. <br />
        <strong>Cultural Festivals:</strong>Events like Coachella and Afro Nation bring diverse artists and audiences together.
      </ul>

      <Typography fontWeight="500" gutterBottom className="w1 text-center">
        The Rise of Global Genres
      </Typography>
      <ul className="f1 mb-4 text-center">
        <strong>:K-Pop</strong>South Korea’s music industry has taken the world by storm with high-energy performances, vibrant visuals, and global fanbases. <br />
        <strong>Afrobeat:</strong>This Nigerian genre has gained international recognition, with artists like Burna Boy and Wizkid leading the charge. <br />
        <strong>Latin Trap and Reggaeton:</strong> Artists like Bad Bunny and Rosalía are reshaping the music landscape with sounds that blend traditional Latin rhythms and contemporary beats.
      </ul>

      <Typography fontWeight="500" gutterBottom className="w1 text-center">
        The Role of Technology in Music Culture
      </Typography>
      <ul className="f1 mb-4 text-center">
        <strong>AI in Music Creation: </strong> Artificial intelligence is being used to compose tracks, blending cultural styles in unexpected ways.<br />
        <strong>Virtual Concerts:</strong> Platforms like Fortnite and Roblox host digital performances, reaching millions worldwide.<br />
        <strong>Social Media Trends:</strong> TikTok challenges and viral dance routines turn songs into global phenomena overnight.ent.
      </ul>

      <Typography fontWeight="500" gutterBottom className="w1 text-center">
        Final Thoughts
      </Typography>
      <Typography fontWeight="500" gutterBottom className="f1 mb-4 text-center">
        Music is a living, breathing part of culture that evolves alongside society. It has the
        <br /> power to unite, inspire, and preserve the unique stories of people from every corner of  <br />
        the globe. In a world where sounds travel faster than ever, the cultural impact of music continues to grow.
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

export default GlobalMusic;
