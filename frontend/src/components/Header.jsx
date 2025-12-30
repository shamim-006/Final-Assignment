import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header>
      <Link to="/">Home</Link> | <Link to="/events">Events</Link> | <Link to="/dashboard">Dashboard</Link>
    </header>
  );
}
