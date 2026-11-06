import { Link } from "react-router-dom";
import Header from "../components/header.tsx";
import Footer from "../components/footer.tsx";

export default function Dashboard() {
  return (
    <div>
      <Header />

      <main style={styles.page}>
        <h1>Daily Puzzles Worth Thinking About</h1>
        <h3>Welcome Shannon</h3>
        <p>Wednesday, November 4th</p>

        <div style={styles.statsBar}>
          <div style={styles.stat}>
            <h3>52</h3>
            <p>Puzzles Solved</p>
          </div>

          <div style={styles.stat}>
            <h3>7</h3>
            <p>Day Streak</p>
          </div>
        </div>

        <section style={styles.cardGrid}>
          <div style={styles.easyCard}>
            <h2>Game 1</h2>
            <Link to="#">
              <button>Play</button>
            </Link>
          </div>

          <div style={styles.mediumCard}>
            <h2>Mosaic</h2>
            <p>Choose a difficulty level</p>

            <Link to="/levels/easy">
              <button>Easy</button>
            </Link>

            <Link to="/levels/medium">
              <button>Medium</button>
            </Link>

            <Link to="/levels/hard">
              <button>Hard</button>
            </Link>
          </div>

          <div style={styles.hardCard}>
            <h2>Game 3</h2>

            <Link to="/#">
              <button>Play</button>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    padding: "40px",
    textAlign: "center",
    maxWidth: "1400px",
    margin: "0 auto",
  },

  statsBar: {
    display: "flex",
    justifyContent: "center",
    gap: "30px",
    marginTop: "30px",
    marginBottom: "40px",
    flexWrap: "wrap",
  },

  stat: {
    backgroundColor: "#ffffff",
    padding: "20px",
    borderRadius: "16px",
    minWidth: "150px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
  },

  cardGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(400px, 1fr))",
    gap: "50px",
    marginTop: "20px",
    justifyContent: "center",
    maxWidth: "1000px",
    margin: "0 auto",
  },
  
  easyCard: {
    backgroundColor: "#F4CC3C",
    borderRadius: "20px",
    padding: "25px",
    minHeight: "220px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
  },

  mediumCard: {
    backgroundColor: "#69D28B",
    borderRadius: "20px",
    padding: "25px",
    minHeight: "220px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
  },

  hardCard: {
    backgroundColor: "#A593F5",
    borderRadius: "20px",
    padding: "25px",
    minHeight: "220px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
  },

  dailyCard: {
    backgroundColor: "#FFB6B6",
    borderRadius: "20px",
    padding: "25px",
    minHeight: "220px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
  },
};
