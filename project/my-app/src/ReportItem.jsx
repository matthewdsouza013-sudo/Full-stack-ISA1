import React, { useState } from "react";

export default function ReportItem() {
  const [status, setStatus] = useState("lost");

  return (
    <div style={styles.container}>
      <div
        style={styles.card}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "scale(1.02)";
          e.currentTarget.style.boxShadow = "0 12px 25px rgba(0, 0, 0, 0.2)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "scale(1)";
          e.currentTarget.style.boxShadow = "0 8px 20px rgba(0, 0, 0, 0.15)";
        }}
      >
        <h2 style={styles.heading}>Report an Item</h2>

        {/* Item Status */}
        <div style={styles.section}>
          <label style={styles.label}>Item Status</label>
          <div style={styles.radioGroup}>
            <label style={{ marginRight: "20px" }}>
              <input
                type="radio"
                name="status"
                value="lost"
                checked={status === "lost"}
                onChange={() => setStatus("lost")}
              />{" "}
              <span style={{ color: "red" }}>🔍 I lost something</span>
            </label>
            <label>
              <input
                type="radio"
                name="status"
                value="found"
                checked={status === "found"}
                onChange={() => setStatus("found")}
              />{" "}
              <span style={{ color: "green" }}>✅ I found something</span>
            </label>
          </div>
        </div>

        {/* Category */}
        <div style={styles.section}>
          <label style={styles.label}>Category</label>
          <select style={styles.input}>
            <option>Electronics</option>
            <option>Books</option>
            <option>Clothing</option>
            <option>Accessories</option>
          </select>
        </div>

        {/* Item Title */}
        <div style={styles.section}>
          <label style={styles.label}>Item Title</label>
          <input
            type="text"
            placeholder="e.g., iPhone 13 Pro, Blue Backpack"
            style={styles.input}
          />
        </div>

        {/* Description */}
        <div style={styles.section}>
          <label style={styles.label}>Description</label>
          <textarea
            placeholder="Provide detailed description including color, brand, distinctive features, etc."
            style={{ ...styles.input, height: "80px" }}
          ></textarea>
        </div>

        {/* Last Seen Location */}
        <div style={styles.section}>
          <label style={styles.label}>Last Seen Location</label>
          <select style={styles.input}>
            <option>Main Library</option>
            <option>Cafeteria</option>
            <option>Classroom</option>
            <option>Sports Ground</option>
          </select>
        </div>

        {/* Contact Email */}
        <div style={styles.section}>
          <label style={styles.label}>Contact Email</label>
          <input
            type="email"
            placeholder="your.email@college.edu"
            style={styles.input}
          />
        </div>

        {/* Submit Button */}
        <button style={styles.button}>
          {status === "lost" ? "Report Lost Item" : "Report Found Item"}
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    backgroundImage: "url('/back2.jpg')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "20px",
  },
card: {
  background: "linear-gradient(135deg, rgba(255, 255, 255, 0.4), rgba(249, 250, 251, 0.4))", // More transparent
  padding: "30px",
  borderRadius: "16px",
  width: "800px",
  maxWidth: "90%",
  boxShadow: "0 8px 20px rgba(0, 0, 0, 0.15)",
  transition: "transform 0.3s ease, box-shadow 0.3s ease",
  backdropFilter: "blur(12px)", // Stronger glass effect
},

  heading: {
    marginBottom: "20px",
    fontSize: "24px",
    fontWeight: "bold",
    color: "#1e3a8a", // Attractive blue tone
    textAlign: "center",
  },
  section: {
    marginBottom: "15px",
  },
  label: {
    display: "block",
    marginBottom: "6px",
    fontWeight: "500",
    color: "#333",
  },
  input: {
    width: "100%",
    padding: "12px",
    border: "1px solid #ccc",
    borderRadius: "8px",
    fontSize: "15px",
    outline: "none",
  },
  radioGroup: {
    display: "flex",
    alignItems: "center",
  },
  button: {
    width: "100%",
    backgroundColor: "#2563eb",
    color: "#fff",
    padding: "14px",
    fontSize: "16px",
    fontWeight: "600",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    transition: "background 0.3s ease",
  },
};
