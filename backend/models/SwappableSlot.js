import mongoose from "mongoose";

const swappableSlotSchema = new mongoose.Schema({
  startTime: {
    type: Date,
    required: true,
  },
  endTime: {
    type: Date,
    required: true,
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
});

const SwappableSlot = mongoose.model("SwappableSlot", swappableSlotSchema);

export default SwappableSlot;
