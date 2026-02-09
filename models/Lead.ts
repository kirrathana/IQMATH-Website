import mongoose from "mongoose";

const LeadSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    phone: { type: String, required: true },

    interestedCourse: {
      type: String,
      enum: [
        "Data Analytics",
        "Business Analytics",
        "Data Engineering",
        "Fullstack Engineering",
        "Other",
      ],
    },

    source: { type: String, default: "Website" },

    status: {
      type: String,
      enum: ["New", "Contacted", "Converted", "Dropped"],
      default: "New",
    },
  },
  { timestamps: true }
);

export default mongoose.models.Lead || mongoose.model("Lead", LeadSchema);
