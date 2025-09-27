import React from "react";
import { Row, Col } from "react-bootstrap";
import Card from "@mui/material/Card";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import CardActionArea from "@mui/material/CardActionArea";
import Avatar from "@mui/material/Avatar";
import Box from "@mui/material/Box";
import { useNavigate } from "react-router-dom";
import "./FeaturedPosts.css"; 

const FeaturedPosts = () => {
  const navigate = useNavigate();

  const posts = [
    {
      id: "girl",
      title: "The Rise of Lo-Fi Music: A Soundtrack for Modern Life",
      image: "/public/girl with headphone.png",
      avatar: "/w2margot.png",
      category: "Culture",
      readTime: "6 MIN READ",
      date: "12.10.20",
    },
    {
      id: "boy",
      title: "The Evolution of Hip-Hop: Beats, Rhymes, and Culture",
      image: "/public/boy with hat.png",
      avatar: "/w3victor.png",
      category: "Culture",
      readTime: "6 MIN READ",
      date: "12.10.20",
    },
  ];

  return (
    <div>
      <Typography
        className="mainhead"
      >
        Featured Posts
      </Typography>

      <Row className="g-4 justify-content-center mb-5">
        {posts.map((post) => (
          <Col xs={12} md={5} key={post.id}>
            <Card className="featured-card">
              <CardActionArea
                style={{ position: "relative" }}
                onClick={() => navigate(`/post/${post.id}`)}
              >
                <CardMedia
                  component="img"
                  height="720"
                  image={post.image}
                  alt={post.title}
                  className="featured-img"
                  style={{ width: "100%", objectFit: "cover" }}
                />

                <Box className="overlay-content">
                  <Avatar
                    alt={post.title}
                    src={post.avatar}
                    sx={{ width: 40, height: 40, mr: 2 }}
                  />
                  <div>
                    <Typography
                      variant="subtitle2"
                      className="overlay-title"
                      sx={{ color: "white", fontWeight: "bold" }}
                    >
                      {post.category} | {post.readTime} | {post.date}
                    </Typography>
                    <Typography
                      variant="body2"
                      className="overlay-body2"
                      sx={{ color: "white", fontWeight: "500" }}
                    >
                      {post.title}
                    </Typography>
                  </div>
                </Box>
              </CardActionArea>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
};

export default FeaturedPosts;
