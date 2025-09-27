import React from 'react';
import { Row, Col } from 'react-bootstrap';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Avatar from '@mui/material/Avatar';
import Typography from '@mui/material/Typography';
import './CulturePage.css';
import Box from '@mui/material/Box';


const cardData = [
  {
    image: '/life1.png',
    avatar: '/w2margot.png',
    title: 'LIFESTYLE | 8 MIN READ | 9.10.23',
    body: 'The Art of Slow Living:Finding Joy in Simplicity'
  },
  {
    image: '/victorsm.png',
    avatar: '/w3victor.png',
    title: 'LIFESTYLE | 8 MIN READ | 7.10.23',
    body: 'Slow Travel:A Cultural Movement Redefining Exploration'
  },
  {
    image:'fplifestyle.png',
    avatar: '/w2margot.png',
    title: 'LIFESTYLE | 8 MIN READ | 4.10.23',
    body: 'Designing Spaces for Mindful Living: A Fusion of Aesthetics'
  }

];

function LifestylePage() {
  return (
    <div className=" px-3 py-4">
      <Typography className="mainhead mb-4">
        Posts in <img src="/fplifestyle.png" alt="Art" className="inline-img rounded-4" /> Lifestyle
      </Typography>

      <Row className="g-4 ">
        {cardData.map((card, idx) => (
          <Col key={idx} xs={12} sm={6} md={4}>
            <Card className="custom-card rounded-4 mx-auto">
              <div className="card-media-wrapper ">
                <CardMedia
                  component="img"
                  height="250"
                  image={card.image}
                  alt={card.title}
                  className="card-img"
                />
              </div>
              <CardContent className="card-content p-5" sx={{backgroundColor:'black',color:'white'
              }}>
                <div className="avatar-title">
                  <Avatar src={card.avatar} alt={card.title} />
                  <Typography variant="body2" className="card-title">
                    {card.title}
                  </Typography>
                </div>
                <Typography variant="h5" className="card-body">
                  {card.body}
                </Typography>
              </CardContent>
            </Card>
          </Col>
        ))}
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
    </div>
  );
}

export default LifestylePage;
