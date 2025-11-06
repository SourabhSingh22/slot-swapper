import Event from "../models/Event.js";
import SwappableSlot from "../models/SwappableSlot.js";
import SwapRequest from "../models/SwapRequest.js";


export const createSwappableSlot = async (req, res) => {
    try {
      const { startTime, endTime } = req.body;
  
      // ✅ Validate required fields
      if (!startTime || !endTime) {
        return res.status(400).json({ message: "Start and End time are required" });
      }
  
      // ✅ Create a new slot
      const newSlot = await SwappableSlot.create({
        startTime,
        endTime,
        userId: req.user.id,
      });
  
      res.status(201).json(newSlot);
    } catch (error) {
      console.error("❌ Error creating swappable slot:", error);
      res.status(500).json({ message: "Error creating swappable slot" });
    }
  };

// ✅ Get all swappable slots (except the current user's)
export const getSwappableSlots = async (req, res) => {
  try {
    const swappableSlots = await Event.find({
      status: "SWAPPABLE",
      userId: { $ne: req.user.id }, // not equal to current user
    }).populate("userId", "name email");

    res.status(200).json(swappableSlots);
  } catch (error) {
    console.error("Error fetching swappable slots:", error);
    res.status(500).json({ message: "Error fetching swappable slots" });
  }
};


// ✅ Create Swap Request
export const createSwapRequest = async (req, res) => {
    try {
      const { mySlotId, theirSlotId } = req.body;
  
      // 1️⃣ Find both events
      const mySlot = await Event.findById(mySlotId);
      const theirSlot = await Event.findById(theirSlotId);
  
      if (!mySlot || !theirSlot) {
        return res.status(404).json({ message: "Slot not found" });
      }
  
      // 2️⃣ Check if both are swappable
      if (mySlot.status !== "SWAPPABLE" || theirSlot.status !== "SWAPPABLE") {
        return res.status(400).json({ message: "Slots must be SWAPPABLE" });
      }
  
      // 3️⃣ Create SwapRequest
      const swapRequest = await SwapRequest.create({
        requesterId: req.user.id,
        requestedUserId: theirSlot.userId,
        mySlotId,
        theirSlotId,
        status: "PENDING",
      });
  
      // 4️⃣ Update slot status to SWAP_PENDING
      mySlot.status = "SWAP_PENDING";
      theirSlot.status = "SWAP_PENDING";
  
      await mySlot.save();
      await theirSlot.save();
  
      res.status(201).json(swapRequest);
    } catch (err) {
      res.status(500).json({ message: "Error creating swap request" });
    }
  };


  // ✅ Respond to swap request (accept or reject)
export const respondToSwapRequest = async (req, res) => {
  try {
    const { requestId } = req.params;
    const { accept } = req.body;

    const request = await SwapRequest.findById(requestId);
    if (!request) {
      return res.status(404).json({ message: "Swap request not found" });
    }

    // If user rejects the request
    if (!accept) {
      request.status = "REJECTED";
      await request.save();

      await Event.findByIdAndUpdate(request.mySlotId, { status: "SWAPPABLE" });
      await Event.findByIdAndUpdate(request.theirSlotId, { status: "SWAPPABLE" });

      return res.json({ message: "Swap rejected successfully", request });
    }

    // ✅ If user accepts the request — perform the swap
    const mySlot = await Event.findById(request.mySlotId);
    const theirSlot = await Event.findById(request.theirSlotId);

    if (!mySlot || !theirSlot) {
      return res.status(404).json({ message: "One or both slots not found" });
    }

    // Swap ownership
    const tempUser = mySlot.userId;
    mySlot.userId = theirSlot.userId;
    theirSlot.userId = tempUser;

    // Update statuses
    mySlot.status = "BUSY";
    theirSlot.status = "BUSY";

    await mySlot.save();
    await theirSlot.save();

    request.status = "ACCEPTED";
    await request.save();

    res.json({ message: "Swap accepted successfully", request });
  } catch (error) {
    console.error("Error responding to swap:", error);
    res.status(500).json({ message: "Error responding to swap request" });
  }
};


// ✅ Get all swap requests for the logged-in user
export const getMySwapRequests = async (req, res) => {
    try {
      const requests = await SwapRequest.find({
        $or: [{ requesterId: req.user.id }, { requestedUserId: req.user.id }],
      })
        .populate("mySlotId")
        .populate("theirSlotId")
        .populate("requesterId", "name email")
        .populate("requestedUserId", "name email");
  
      res.status(200).json(requests);
    } catch (err) {
      res.status(500).json({ message: "Error fetching swap requests" });
    }
  };