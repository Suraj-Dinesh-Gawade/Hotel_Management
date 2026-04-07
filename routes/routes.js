import express from "express";
const router = express.Router();
import { previewPrice, saveBooking, getBookings, deleteBooking } from "../controller/bookingsController.js";

router.post("/previewPrice", previewPrice);
router.post("/saveBooking", saveBooking);
router.get("/bookings", getBookings);
router.delete("/:id", deleteBooking);

export default router;
