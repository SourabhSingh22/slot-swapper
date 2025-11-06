import express from "express";
import { createSwappableSlot, createSwapRequest, getMySwapRequests, getSwappableSlots, respondToSwapRequest } from "../controllers/swapController.js";
import { verifyToken } from "../middleware/authMiddleware.js";


const router = express.Router();

// ✅ Create a new swappable slot
router.post("/swappable-slots", verifyToken, createSwappableSlot);

// ✅ Route for getting all swappable slots
router.get("/swappable-slots", verifyToken, getSwappableSlots);

// ✅ Route for creating a swap request
router.post("/swap-request", verifyToken, createSwapRequest);

// ✅ Respond to swap request (accept/reject)
router.post("/swap-response/:requestId", verifyToken, respondToSwapRequest);

router.get("/my-swap-requests", verifyToken, getMySwapRequests);

export default router;
