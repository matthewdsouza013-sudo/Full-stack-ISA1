import React from "react";

function AboutUs() {
  return (
    <div
      style={{
        backgroundImage: "url('/back2.jpg')", // Ensure this image is in public folder
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        color: "#fff",
        textAlign: "center",
        padding: "50px 20px",
      }}
    >
      <div
        style={{
          background: "rgba(0, 0, 0, 0.6)", // Darker overlay for better readability
          padding: "40px",
          borderRadius: "15px",
          maxWidth: "1000px",
          boxShadow: "0 10px 25px rgba(0, 0, 0, 0.4)",
        }}
      >
        <h1 style={{ fontSize: "40px", marginBottom: "20px" }}>About Us</h1>
        <p style={{ fontSize: "20px", lineHeight: "1.8", marginBottom: "25px" }}>
          Welcome to <strong>Campus Lost & Found</strong>! Our platform is designed to help students, faculty, and staff easily report and recover lost items on campus. We understand how stressful losing something important can be, so we aim to make the process simple, quick, and reliable.
        </p>

        <h2 style={{ fontSize: "28px", marginBottom: "15px" }}>Our Mission</h2>
        <p style={{ fontSize: "18px", lineHeight: "1.8", marginBottom: "25px" }}>
          Our mission is to build a responsible and supportive community where lost belongings can be safely returned to their rightful owners. We believe in trust, honesty, and collaboration to make campus life better for everyone.
        </p>

        <h2 style={{ fontSize: "28px", marginBottom: "15px" }}>How It Works</h2>
        <ul
          style={{
            textAlign: "left",
            fontSize: "18px",
            lineHeight: "1.8",
            margin: "0 auto 30px",
            maxWidth: "800px",
          }}
        >
          <li>  Browse through items that have been found by others on campus.</li>
          <li>  Report your lost item with details and upload a picture if possible.</li>
          <li>  If you find something, report it so it can be claimed by the rightful owner.</li>
          <li>  Stay updated with notifications when your item is found.</li>
        </ul>

        <h2 style={{ fontSize: "28px", marginBottom: "15px" }}>Why Choose Us?</h2>
        <p style={{ fontSize: "18px", lineHeight: "1.8", marginBottom: "25px" }}>
          We provide a secure and efficient platform for handling lost and found items. Our user-friendly interface ensures you can report or find items in just a few clicks.
        </p>

        <h2 style={{ fontSize: "28px", marginBottom: "15px" }}>Contact Us</h2>
        <p style={{ fontSize: "18px", lineHeight: "1.8" }}>
          Have questions or feedback? Reach out to us at <strong>feedbackCenter@campuslf.com</strong> or visit the campus help desk. Together, let’s make our campus a better place!
        </p>
      </div>
    </div>
  );
}

export default AboutUs;
