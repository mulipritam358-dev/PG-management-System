const express = require("express");
const router = express.Router();
const { updatedBedStatus, getAllRooms, vacantBed, getFilterRooms } = require("../../controller/bedcontroller");
const { authenticateToken, requireRole } = require("../../middleware/authMiddleware");

router.use(authenticateToken, requireRole("admin"));
router.patch("/rooms/:roomNumber/beds/:bedId", updatedBedStatus);
router.get("/rooms", getAllRooms);
router.get("/filteredrooms", getFilterRooms)
router.delete("/vacantBed/:roomNumber/beds/:bedId", vacantBed)
module.exports = router;
 