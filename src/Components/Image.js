// Image.js
import React from "react";

function Image({ image, name }) {
  return <img src="images.jpeg" alt={name} style={{ maxWidth: "100%" }} />;
}

export default Image;
