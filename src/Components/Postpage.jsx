import React from "react";
import { useParams } from "react-router-dom";
import Girlbig from "./Girlbig";
import BoyBig from "./BoyBig";

const PostPage = () => {
  const { id } = useParams();

  if (id === "girl") {
    return <Girlbig />;
  } else if (id === "boy") {
    return <BoyBig />;
  } else {
    return <div style={{ padding: "50px", textAlign: "center" }}>Post not found</div>;
  }
};

export default PostPage;
