import React from "react";
import { Link } from "react-router-dom";
import { Box } from "@mui/material";

const Featured = () => {
  return (
    <Box sx={{ display: "flex", justifyContent: "center", gap: 4, mt: 5, flexWrap: "wrap" }}>
      <Link to="/post/girl">
        <img
          src="/girl-with-headphone.png"
          alt="Girl Big"
          style={{ width: 300, cursor: "pointer" }}
        />
      </Link>
      <Link to="/post/boy">
        <img
          src="/boy-headphones.png"
          alt="Boy Big"
          style={{ width: 300, cursor: "pointer" }}
        />
      </Link>
    </Box>
  );
};

export default Featured;
