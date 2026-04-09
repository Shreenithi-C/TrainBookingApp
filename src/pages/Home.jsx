import React from "react";
import Header from "../components/Header";
import FindTrainsCard from "../components/FindTrainsCard";
import PopularRoutes from "../components/PopularRoutes";
import FooterNav from "../components/FooterNav";
import "../styles/home.scss";

function Home() {
  return (
    <div className="home-page">
        <div className="hero-section">
            <div className="background-image">
                <Header />
            </div>
        </div>
      <FindTrainsCard />
      <PopularRoutes />
      <FooterNav />
    </div>
  );
}

export default Home;
