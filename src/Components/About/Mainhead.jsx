import React from "react";
import { Typography, Box, Card, CardMedia, CardContent, Avatar } from "@mui/material";
import { Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";   

const Mainhead = () => {
   

  return (
    <Box style={{ padding: "50px 20px" }}>
      <Row className="g-4 align-items-start">
      
        <Col md={6}>
          <div className="image-container">
            <img
              src="/partnerus.webp"
              alt="Harrison Cole"
              className="harrison-img"
            />
          </div>
        </Col>

        
        <Col md={6}>
          
          <Typography variant="h1"  gutterBottom className="semibold head " >
            About Artist
          </Typography>
          <Typography variant="h6"  gutterBottom style={{ lineHeight: 1.7 }}>
At the intersection of creativity, culture, and connection, we craft stories that inspire and resonate. Our work is more than design—it’s a celebration of artistry, identity, and the moments that shape us.
          </Typography>

         
  <Typography variant="h6"  gutterBottom style={{ lineHeight: 1.7 }} className="mt-4">
Rooted in a deep appreciation for aesthetics and innovation, we create environments that bridge the worlds of art and design, blending bold vision with meticulous attention to detail. Whether through evocative visuals, thoughtful compositions, or immersive narratives, our approach is defined by its clarity and depth.          </Typography>
            <Typography variant="h6"  gutterBottom style={{ lineHeight: 1.7 }} className="mt-4">
We believe in the power of collaboration and the beauty of individuality. Every project we undertake is a reflection of the people, ideas, and emotions that inspire it—unique, intentional, and timeless.          </Typography>
  <Typography variant="h6"  gutterBottom style={{ lineHeight: 1.7 }} className="mt-4">
Welcome to our world. Let’s create something extraordinary together.          </Typography>
        </Col>
      </Row>
  
    </Box>
  );
};

export default Mainhead;
