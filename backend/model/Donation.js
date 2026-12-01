import mongoose from "mongoose";

const donationSchema = new mongoose.Schema(
  {
    foodItem: {
      type: String,
      required: true,
      trim: true,
    },
    donorEmail: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },
    category: {
      type: String,
      required: true,
    },
    quantityKg: {
      type: Number,
      required: true,
      min: 1,
      max: 500,
    },
  },
  { timestamps: true }
);

const Donation = mongoose.model("Donation", donationSchema);
export default Donation;
