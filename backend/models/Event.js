import mongoose from "mongoose";

const eventSchema = new mongoose.Schema({
  name: String,
  date: String,
  time: String,
  location: String,
  category: String,
  description: String,
  userId: String
});

export default mongoose.model("Event", eventSchema);
