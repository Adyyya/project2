import React from "react";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

function App() {
  const styles = {
    app: {
      fontFamily: "Arial, sans-serif",
      backgroundColor: "#fff",
      minHeight: "100vh",
      color: "#222",
      width: "100vw",
      margin: 0,
      padding: 0,
    },
    header: {
      background: "#f1f1f1",
      padding: "50px 20px",
      textAlign: "center",
      fontSize: "32px",
      fontWeight: "bold",
      color: "#333",
      letterSpacing: "1px",
    },
    container: {
      display: "flex",
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "flex-start",
      gap: "32px",
      width: "100vw",
      maxWidth: "none",
      padding: "30px 0 60px 0",
      margin: 0,
    },
    card: {
      background: "#fff",
      padding: "32px 32px 24px 32px",
      boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
      borderRadius: "12px",
      minWidth: "340px",
      maxWidth: "600px",
      flex: 1,
    },
    sectionTitle: {
      fontSize: "20px",
      marginBottom: "20px",
      fontWeight: "bold",
      color: "#222",
      borderBottom: "2px solid #28a745",
      display: "inline-block",
      paddingBottom: "5px",
    },
    detailItem: {
      display: "flex",
      alignItems: "center",
      marginBottom: "18px",
      fontSize: "15px",
      color: "#444",
    },
    icon: {
      marginRight: "12px",
      color: "#28a745",
      flexShrink: 0,
    },
    form: {
      display: "grid",
      gridTemplateColumns: "repeat(3, 1fr)",
      gap: "12px",
      marginBottom: "15px",
    },
    input: {
      padding: "12px",
      border: "1px solid #ddd",
      borderRadius: "6px",
      fontSize: "14px",
      color: "#6a6868ff",
      background: "#fff",
    },
    textarea: {
      gridColumn: "1 / -1",
      minHeight: "100px",
      padding: "12px",
      border: "1px solid #ddd",
      borderRadius: "6px",
      fontSize: "14px",
      color: "#222",
      background: "#fff",
    },
    button: {
      gridColumn: "1 / -1",
      padding: "14px",
      border: "none",
      backgroundColor: "#28a745",
      color: "white",
      fontSize: "16px",
      fontWeight: "bold",
      borderRadius: "6px",
      cursor: "pointer",
      transition: "0.3s",
    },
    map: {
      marginTop: "20px",
    },
    '@media (max-width: 900px)': {
      container: {
        flexDirection: "column",
        alignItems: "center",
        gap: "24px",
        padding: "24px 0 40px 0",
      },
      card: {
        minWidth: "unset",
        maxWidth: "98vw",
        margin: "0 auto",
      },
    },
  };

  return (
    <div style={styles.app}>
      {/* Header */}
      <header style={styles.header}>Contact Us</header>

      <div style={styles.container}>
        {/* Contact Details */}
        <div style={styles.card}>
          <h3 style={styles.sectionTitle}>Contact Details</h3>

          <div style={styles.detailItem}>
            <MapPin style={styles.icon} size={20} />
            <p>No 1, Sundarar Street, Velachery main road, Rajakilpakkam, Chennai 600 073</p>
          </div>

          <div style={styles.detailItem}>
            <Phone style={styles.icon} size={20} />
            <p>‪+91 9047011110‬</p>
          </div>

          <div style={styles.detailItem}>
            <Mail style={styles.icon} size={20} />
            <p>customersupport@freshma.in</p>
          </div>

          <div style={styles.detailItem}>
            <Clock style={styles.icon} size={20} />
            <p>Monday - Sunday : 7:00 AM – 9:00 PM</p>
          </div>
        </div>

        {/* Contact Form & Map */}
        <div style={styles.card}>
          <h3 style={styles.sectionTitle}>Contact Form</h3>
          <p style={{ color: "#555", marginBottom: "15px" }}>
            Whether you have questions or you would just like to say hello, contact us.
          </p>

          <form style={styles.form}>
            <input type="text" placeholder="Your Name" style={styles.input} required />
            <input type="email" placeholder="Email Address" style={styles.input} required />
            <input type="text" placeholder="Phone Number" style={styles.input} required />
            <textarea placeholder="Hi there, we would like to hear your words" style={styles.textarea}></textarea>
            <button type="submit" style={styles.button}>
              SUBMIT
            </button>
          </form>

          <div style={styles.map}>
            <h3 style={styles.sectionTitle}>Contact Location</h3>
            <iframe
              title="map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.548795377274!2d80.197034!3d13.0836!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5265de9ecdb8fb%3A0x1f9f81cf5c7d6c2d!2sRRK%20Fish%20Stall%20Annanagar!5e0!3m2!1sen!2sin!4v1692000000000!5m2!1sen!2sin"
              width="100%"
              height="250"
              style={{ border: 0, borderRadius: "8px" }}
              allowFullScreen=""
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;