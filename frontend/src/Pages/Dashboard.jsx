import axios from "axios";
import { useEffect, useState } from "react";
import { useStore } from "../api/store";

export default function Dashboard() {
  const { token, events, fetchEvents } = useStore();

  const [form, setForm] = useState({
    name: "",
    date: "",
    time: "",
    location: "",
    category: "",
    description: ""
  });

  useEffect(() => {
    fetchEvents();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const createEvent = async () => {
    await axios.post(
      "http://localhost:5000/api/events",
      form,
      { headers: { authorization: token } }
    );
    fetchEvents();
  };

  const deleteEvent = async (id) => {
    await axios.delete(
      `http://localhost:5000/api/events/${id}`,
      { headers: { authorization: token } }
    );
    fetchEvents();
  };

  return (
    <div className="container">
      <h2>Create Event</h2>

      <input name="name" placeholder="Event Name" onChange={handleChange} />
      <input name="date" type="date" onChange={handleChange} />
      <input name="time" type="time" onChange={handleChange} />
      <input name="location" placeholder="Location" onChange={handleChange} />
      <input name="category" placeholder="Category" onChange={handleChange} />
      <textarea name="description" placeholder="Description" onChange={handleChange}></textarea>

      <button onClick={createEvent}>Create Event</button>

      <h2>My Events</h2>
      {events.map((e) => (
        <div className="card" key={e._id}>
          <h4>{e.name}</h4>
          <button onClick={() => deleteEvent(e._id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}
