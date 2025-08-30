import React, { useState } from "react";
import LostAndFound from "./LostAndFound";
import ReportItem from "./ReportItem";
import AboutUs from "./AboutUs";
import HeroCarousel from "./HeroCarousel";

function App() {
  const [activePage, setActivePage] = useState("browse");

  return (
    <div
      style={{
        fontFamily: "'Poppins', Arial, sans-serif",
        backgroundImage: "url('/back2.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Header */}
      <header
        style={{
          background: "rgba(255, 255, 255, 0.8)",
          backdropFilter: "blur(8px)",
          position: "sticky",
          top: 0,
          zIndex: 1000,
          padding: "10px 20px", // ↓ Reduced padding
          boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
        }}
      >
        {/* Logo + Title & Tagline */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "10px",
            marginBottom: "10px",
          }}
        >
          <img
            src="/logo11.png" // Replace with your logo path
            alt="Campus Lost & Found Logo"
            style={{
              width: "80px", // ↓ Reduced size
              height: "80px", // ↓ Reduced size
              borderRadius: "8px",
              objectFit: "cover",
            }}
          />

          <div style={{ textAlign: "center" }}>
            <h1
              style={{
                color: "#000",
                fontSize: "24px", // ↓ Reduced font size
                margin: "0",
                fontWeight: "700",
              }}
            >
              Campus Lost & Found
            </h1>
            <p
              style={{
                color: "#000",
                fontSize: "14px", // ↓ Smaller tagline
                marginTop: "5px",
              }}
            >
              Helping students reconnect with their belongings
            </p>
          </div>
        </div>

        <hr
          style={{
            margin: "8px auto 10px",
            width: "80%",
            borderColor: "#ccc",
          }}
        />

        {/* Navigation */}
        <nav
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "20px", // ↓ Reduced gap
            fontSize: "16px", // ↓ Reduced font size
            fontWeight: "500",
          }}
        >
          {["browse", "report", "about"].map((page) => (
            <span
              key={page}
              style={{
                cursor: "pointer",
                color: activePage === page ? "#2563eb" : "#000",
                fontWeight: activePage === page ? "bold" : "normal",
                position: "relative",
                padding: "3px 0",
              }}
              onClick={() => setActivePage(page)}
              onMouseEnter={(e) =>
                (e.target.style.color = activePage === page
                  ? "#2563eb"
                  : "#1d4ed8")
              }
              onMouseLeave={(e) =>
                (e.target.style.color = activePage === page
                  ? "#2563eb"
                  : "#000")
              }
            >
              {page === "browse"
                ? "Browse Items"
                : page === "report"
                ? "Report Item"
                : "About Us"}
              {activePage === page && (
                <div
                  style={{
                    height: "2px", // ↓ Reduced underline thickness
                    background: "#2563eb",
                    width: "100%",
                    position: "absolute",
                    bottom: "-4px",
                    left: 0,
                    borderRadius: "2px",
                  }}
                ></div>
              )}
            </span>
          ))}
        </nav>
      </header>

      {/* Main Content */}
      <main
        style={{
          flex: 1,
          padding: "30px",
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >
        {activePage === "browse" && (
          <>
            <LostAndFound />
            <HeroCarousel />
          </>
        )}
        {activePage === "report" && <ReportItem />}
        {activePage === "about" && <AboutUs />}
      </main>

      {/* Footer */}
      <footer
        style={{
          textAlign: "center",
          padding: "15px",
          background: "rgba(154, 167, 226, 0.9)",
          backdropFilter: "blur(6px)",
          fontSize: "14px",
          color: "#222",
          marginTop: "auto",
        }}
      >
        © {new Date().getFullYear()} Campus Lost & Found. All rights reserved.
      </footer>
    </div>
  );
}

export default App;
