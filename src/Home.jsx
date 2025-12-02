import { Link } from "react-router-dom";
import React from "react";
import "./Home.css";

const Home = () => {
  return (
    <div className="home-body">
      <header className="header">
        <div className="nav-container">
          <div className="nav-left">Home</div>

          <nav className="nav-right">
            <Link to="/log">Login</Link>
            <Link to="/reg">Sign Up</Link>
          </nav>
        </div>
      </header>

      <main className="main">
        <section className="hero">
          <h1>Welcome to Our Website</h1>
          <p>
          We are a modern and forward-thinking organization dedicated to delivering high-quality digital solutions.
          Our focus is on building user-friendly applications, responsive websites, and reliable software products that
          help individuals and businesses achieve their goals.
          </p>
          <button>Get Started</button>
        </section>
      </main>
    </div>
  );
};

export default Home;
