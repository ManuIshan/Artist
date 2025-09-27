// Girlbig.js
import React from 'react';
import { Avatar, Typography, Box, Card, CardMedia, CardContent } from '@mui/material';
import { Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';  
import './Aesthetics.css'
const Aesthetics = () => {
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
      title: 'The Visual Soundtrack: How Album Art Shapes Music',
      category: 'DESIGN',
      readTime: '7 MIN READ',
      date: '3.10.23',
      image: '/boysm2.png',
      avatar: '/w3victor.png',
      link: '/globalmusic',   
    },
  ];

  return (
    <Box className="pt-5 px-5">
      <Typography variant="h5" fontWeight="bold" gutterBottom className="fs-6 text-secondary">
        DESIGN
      </Typography>

      <Typography fontWeight="500" gutterBottom className="w1">
        Designing for Cultural Impact: How<br />  Aesthetics Shape Society
      </Typography>

      <Box sx={{ display: 'flex', alignItems: 'center', mt: 2, mb: 5, flexWrap: 'wrap' }}>
        <Avatar alt="Margot Wien" src="/w3victor.png" sx={{ width: 30, height: 30, mr: 1.5 }} />
        <Typography variant="body2" fontWeight="bold" sx={{ mr: 2 }}>
         VIKTOR LANGSTON
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mr: 2 }}>
          OCT 05, 2023
        </Typography>
        <Typography variant="body2" color="text.secondary">
          • 9 MIN READ
        </Typography>
      </Box>

      <Card className="featured-card mb-5">
        <CardMedia
          component="img"
          height="620"
          image="/boysm1.png"
          alt="Lo-Fi Music"
          style={{ width: '100%', objectFit: 'cover' }}
        />
      </Card>

      <Typography fontWeight="500" gutterBottom className="f1 mb-4 text-center">
Design has always been a reflection of the cultural moment, serving as both a mirror
 <br />and a catalyst for change. From architecture that preserves heritage to graphic
        <br /> campaigns that spark movements, the intersection of design and culture is a powerful force.
      </Typography>

      <Typography fontWeight="500" gutterBottom className="w1 text-center">
The Role of Design in Shaping Culture
      </Typography>
          <Typography fontWeight="500" gutterBottom className="f1 mb-4 text-center">
Design doesn’t just respond to culture—it influences it. Through visuals, materials, and     
 <br />spaces, designers create shared experiences that shape how we see the world.
        
      </Typography>
        <Typography fontWeight="500" gutterBottom className="w1 text-center">
  Examples of Design Driving Cultural Narratives:
      </Typography>
      
   
      <ul className="f1 mb-4 text-center">
        <strong>Political Posters:</strong> Bold typography and imagery have been used in campaigns like Shepard Fairey’s Hope poster for Barack Obama. <br />
        <strong>Urban Spaces:</strong>  Public parks like New York’s High Line turn forgotten spaces into cultural hubs. <br />
        <strong>Product Design:</strong>Iconic products like the iPhone redefine not only functionality but cultural values like connectivity and innovation. <br />
      </ul>

      <Typography fontWeight="500" gutterBottom className="f1 mb-4 text-center">
    “Good design doesn’t just look good—it tells a story that resonates across generations,” says cultural historian Mia Larkin.

      </Typography>

      <Typography fontWeight="500" gutterBottom className="w1 text-center">
   Principles of Culturally Sensitive Design:
      </Typography>
      <ul className="f1 mb-4 text-center">
        <strong>Research Deeply: </strong> Understand the history, values, and symbols of the culture you’re working with. <br />
        <strong>Collaborate Locally: </strong>  Partner with community members to ensure authenticity. <br />
        <strong>Avoid Stereotypes:</strong>Design should amplify, not oversimplify, cultural narratives.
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
    Notable Examples:
      </Typography>
      <ul className="f1 mb-4 text-center">
        <strong>Adidas x Indigenous Artists:  </strong> Collaborations that honor Indigenous patterns and craftsmanship.    <br />

        <strong>Architecture in Africa:</strong> Projects like Francis Kéré’s sustainable school designs reflect local materials and traditions.

.<br />
        
      </ul>

      <Typography fontWeight="500" gutterBottom className="w1 text-center">
     Cultural Movements Shaping Modern Design 
      </Typography>
       <ul className="f1 mb-4 text-center">
        <strong>De-Colonization of Design:</strong>Designers are moving away from Eurocentric aesthetics to embrace a wider range of global perspectives. <br />
        <strong>Sustainability as a Value:</strong>From eco-friendly packaging to green architecture, sustainability is becoming a universal cultural priority. <br />
        <strong>Digital Globalization:</strong> Platforms like Behance and Pinterest allow designers worldwide to share ideas, creating a cross-cultural exchange of aesthetics.
      </ul>
   <Typography fontWeight="500" gutterBottom className="w1 text-center">
    How Designers Can Make an Impact
      </Typography>
<ul className="f1 mb-4 text-center">
        <strong>Start with a Story:</strong> The best designs have a narrative at their core.<br />
        <strong>Use Local Materials:</strong>For physical designs, sourcing locally can connect the product to its cultural context. <br />
        <strong>Be Inclusive:</strong> Consider how your design will be received by different audiences and aim for universal appeal.
      </ul>

<Typography fontWeight="500" gutterBottom className="w1 text-center">
   Final Thoughts
      </Typography>
      <Typography fontWeight="500" gutterBottom className="f1 mb-4 text-center">
    Design isn’t just about aesthetics—it’s about impact. By embracing cultural narratives
        <br /> and creating with intention, designers can leave a legacy that goes far beyond the <br />
screen or the page. In doing so, they help shape the world we live in, one thoughtful design at a time.

      </Typography>

      <Row className="g-4 mt-5 justify-content-center">
        {smallArticles.map((article, index) => (
          <Col md={7} key={index}>
            {/* ✅ Clickable card */}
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

export default Aesthetics;
