import mongoose, { Schema, models, model } from "mongoose";

const MetricSchema = new Schema({
  label: { type: String, required: true },
  value: { type: String, required: true }
});

export default models.Metric || model("Metric", MetricSchema);
