import React from "react";
import Card from "react-bootstrap/Card";
import Header from "./Components/Header";
import productData from "./data/productData"; 
import Product from "./Components/product";
import 'bootstrap/dist/css/bootstrap.min.css';


function App() {
  // 💫 Déclare ton prénom ici
  const firstName = "Mbeugue"; // Mets ton prénom ou "" pour tester le cas "Hello, there !"

  return (
    <div
      className="d-flex flex-column align-items-center justify-content-center vh-100"
      style={{
        background: "linear-gradient(135deg, #74ABE2 0%, #5563DE 100%)",
        fontFamily: "'Poppins', sans-serif",
      }}
    >
      {/* 🪄 Carte produit */}
      <Card
        style={{
          width: "26rem",
          borderRadius: "20px",
          boxShadow: "0 8px 20px rgba(0, 0, 0, 0.2)",
          overflow: "hidden",
          backgroundColor: "white",
        }}
      >
        <Card.Header
          className="text-center fw-bold fs-4"
          style={{
            backgroundColor: "#5563DE",
            color: "white",
            letterSpacing: "1px",
          }}
        >
          <Header />
        </Card.Header>
        <Card.Body className="text-center">
          <Product product={productData} />
        </Card.Body>
      </Card>

      {/* 💬 Message sous la carte */}
      <p
        className="mt-4 fw-semibold"
        style={{
          color: "white",
          fontSize: "1.5rem",
          textShadow: "1px 1px 5px rgba(0,0,0,0.3)",
        }}
      >
        {firstName ? `Hello, ${firstName} 👋!` : "Hello, there 👀!"}
      </p>

      {/* 🌟 Image conditionnelle */}
      {firstName && (
        <img
          src="./images.jpeg"
          alt="profile"
          style={{
            width: "100px",
            margin: "-20px",
            height: "60px",
            borderRadius: "50%",
            marginTop: "10px",
            boxShadow: "0 4px 15px rgba(255, 255, 255, 0.3)",
            border: "4px solid white",
            objectFit: "cover",
            transition: "transform 0.4s ease",
          }}
          onMouseOver={(e) => (e.currentTarget.style.transform = "scale(1.1)")}
          onMouseOut={(e) => (e.currentTarget.style.transform = "scale(1)")}
        />
      )}
    </div>
  );
}

export default App;
