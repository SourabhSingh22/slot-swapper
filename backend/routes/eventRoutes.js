import express from "express";
import {createEvent, getMyEvents, updateEventStatus, deleteEvent,} from "../controllers/eventController.js";
import { verifyToken } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", verifyToken, createEvent);
router.get("/", verifyToken, getMyEvents);
router.put("/:id", verifyToken, updateEventStatus);
router.delete("/:id", verifyToken, deleteEvent);

export default router;
