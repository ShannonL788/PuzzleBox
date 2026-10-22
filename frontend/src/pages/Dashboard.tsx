import { Link } from "react-router-dom";

export default function Dashboard() {
    return (
    <div>
      <h1>Dashboard</h1>
      <p>Welcome to your dashboard!</p>

      <p>Go to{""}
        <Link to="/register">Sokoban</Link>
      </p>
    </div>
  );
}