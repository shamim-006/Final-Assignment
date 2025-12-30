import { useEffect } from "react";
import { useStore } from "../api/store";

export default function Events() {
  const { events, fetchEvents } = useStore();

  useEffect(() => {
    fetchEvents();
  }, []);

  return (
    <div className="container">
      <h2>All Events</h2>
      {events.map(e => (
        <div className="card" key={e._id}>
          <h3>{e.name}</h3>
          <p>{e.date} | {e.time}</p>
          <p>{e.location}</p>
          <p>{e.category}</p>
        </div>
      ))}
    </div>
  );
}
