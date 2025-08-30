import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "./HeroCarousel.css";

const HeroCarousel = () => {
  const heroes = [
    {
      id: 1,
      name: "Biswa Gurung",
      location: "Library",
      found: "Found key",
      image: "/pass1.jpg",
    },
    {
      id: 2,
      name: "Rikpu Kamcham",
      location: "Classroom",
      found: "Found Keychain",
      image: "/pass2.jpg",
    },
    {
      id: 3,
      name: "Zaayed N H Laskar",
      location: "Canteen",
      found: "Found Phone",
      image: "/pass3.webp",
    },
    {
      id: 4,
      name: "Anisha Paul",
      location: "Hostel",
      found: "Found Bag",
      image: "/pass4.png",
    },
    {
      id: 5,
      name: "Rohit Sharma",
      location: "Sports Ground",
      found: "Found Shoes",
      image: "/pass5.jpg",
    },
  ];

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,  // Show 3 cards on desktop
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2500,
    arrows: false,
    responsive: [
      {
        breakpoint: 1024, // Tablet & small screens
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 600, // Mobile
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  return (
    <div className="hero-carousel-container">
      <h2 className="hero-title">Heroes of the Month</h2>
      <p className="hero-subtitle">
        Heroes are those who never take anything for granted even after getting
        a chance and remain honest in their lives!
      </p>

      <Slider {...settings}>
        {heroes.map((hero) => (
          <div className="hero-slide" key={hero.id}>
            <div className="hero-card">
              <img src={hero.image} alt={hero.name} className="hero-image" />
              <h4>{hero.name}</h4>
              <p>
                {hero.location} – {hero.found}
              </p>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default HeroCarousel;
