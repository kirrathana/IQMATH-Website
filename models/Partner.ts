import mongoose, { Schema, models, model } from "mongoose";

const PartnerSchema = new Schema({
  name: { type: String, required: true },
  logoUrl: { type: String, required: true },
  website: { type: String }
});

export default models.Partner || model("Partner", PartnerSchema);
