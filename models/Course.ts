import mongoose, { Schema, models, model } from "mongoose";

const CourseSchema = new Schema({
  title: { type: String, required: true },
  category: { type: String },
  description: { type: String },
  topics: [String],
  active: { type: Boolean, default: true }
});

export default models.Course || model("Course", CourseSchema);
