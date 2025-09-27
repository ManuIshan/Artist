// Girlbig.js
import React from 'react';
import { Avatar, Typography, Box, Card, CardMedia, CardContent } from '@mui/material';
import { Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import './Sound.css'
const Harrison1 = () => {
  const smallArticles = [
    {
      title: 'Living Artfully:How to Bring Creativity into Everyday Life',
      category: 'ART',
      readTime: '7 MIN READ',
      date: '1.10.23',
      image: '/balls.png',
      avatar: '/w1harrison.png',
      link: '/harrison2',
    },
  ];

  return (
    <Box className="pt-5 px-5">
      <Typography variant="h5" fontWeight="bold" gutterBottom className="fs-6 text-secondary">
        ART
      </Typography>

      <Typography fontWeight="500" gutterBottom className="w1">
        The Intersection of Art and Culture: <br />  How Creativity Shapes Identity
      </Typography>

      <Box sx={{ display: 'flex', alignItems: 'center', mt: 2, mb: 5, flexWrap: 'wrap' }}>
        <Avatar alt="Margot Wien" src="/w1harrison.png" sx={{ width: 30, height: 30, mr: 1.5 }} />
        <Typography variant="body2" fontWeight="bold" sx={{ mr: 2 }}>
          HARRISON COLE
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mr: 2 }}>
          OCT 08, 2023
        </Typography>
        <Typography variant="body2" color="text.secondary">
          • 6 MIN READ
        </Typography>
      </Box>

      <Card className="featured-card mb-5">
        <CardMedia
          component="img"
          height="620"
          image="/fpart.png"
          alt="Lo-Fi Music"
          style={{ width: '100%', objectFit: 'cover' }}
        />
      </Card>

      <Typography fontWeight="500" gutterBottom className="f1 mb-4 text-center">
        Art and culture have always been deeply intertwined, each influencing and reflecting
        <br />the other. From street murals that tell stories of resistance to avant-garde exhibitions
        <br /> challenging societal norms, this dynamic relationship continues to evolve.
      </Typography>

      <Typography fontWeight="500" gutterBottom className="w1 text-center">
        Art as a Mirror of Culture
      </Typography>
      <Typography fontWeight="500" gutterBottom className="f1 mb-4 text-center">
        Art doesn’t exist in a vacuum—it’s a response to the world around us. Whether it’s a <br />
        political movement or a cultural celebration, artists capture and amplify the emotions of the time.

      </Typography>
      <Typography fontWeight="500" gutterBottom className="w1 text-center">
        Examples of Art Reflecting Culture:
      </Typography>
      <ul className="f1 mb-4 text-center">
        <strong>The Harlem Renaissance: </strong> This artistic explosion of the 1920s celebrated Black culture through music, literature, and visual arts.
        <br />
        <strong>Street Art and Protest: </strong>   Murals like those seen during global movements such as Black Lives Matter use public spaces to share powerful messages. <br />
        <strong>Indigenous Art:</strong>Across the world, Indigenous artists preserve traditions and identity through their work, blending heritage with contemporary themes.
      </ul>


      <Typography fontWeight="500" gutterBottom className="f1 mb-4 text-center">
        “Art is a language—one that transcends borders and speaks to the shared human experience,” says curator Isabel Wright.
      </Typography>

      <Typography fontWeight="500" gutterBottom className="w1 text-center">
        Ways Culture Inspires Art:
      </Typography>
      <ul className="f1 mb-4 text-center">
        <strong>Fashion and Textile Design: </strong>Traditional patterns from regions like Africa, Asia, and Latin America inspire modern fashion collections.
        <br />
        <strong>Architecture: </strong> Buildings such as the Sagrada Família in Barcelona reflect cultural and religious influences in every detail.<br />
        <strong>Film and Photography:</strong>Cultural diversity is captured and celebrated through visual storytelling, connecting audiences across the globe.
      </ul>

      <Typography fontWeight="500" gutterBottom className="w1 text-center">
        The Role of Technology in the Art-Culture Dialogue
      </Typography>
      <ul className="f1 mb-4 text-center">
        <strong>Virtual Museums:</strong>Experience cultural art collections from anywhere in the world.

        <br />
        <strong>NFTs and Digital Art:</strong>Emerging technologies are enabling new ways for artists to monetize and preserve culturally significant works.<br />

      </ul>

      <Typography fontWeight="500" gutterBottom className="w1 text-center">
        Celebrating Diversity Through Art
      </Typography>
      <ul className="f1 mb-4 text-center">
        SOne of the most beautiful aspects of art is its ability to celebrate diversity. It highlights the richness of different cultures while fostering understanding and empathy.



        .<br />

      </ul>



      <Typography fontWeight="500" gutterBottom className="w1 text-center">
        Final Thoughts
      </Typography>
      <Typography fontWeight="500" gutterBottom className="f1 mb-4 text-center">
        Whether it’s a classic LP cover or a digital masterpiece, album art continues to play a
        <br />As we continue to navigate a globalized world, the dialogue between the two remains more vital than ever.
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

export default Harrison1;