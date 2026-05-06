const router = require("express").Router();
const { protect } = require("../middleware/authMiddleware");
const { authorize } = require("../middleware/roleMiddleware");

// Yahan check karein ki jo function aap use kar rahe hain, wo import ho raha hai ya nahi
const { getUsers } = require("../controllers/userController"); 

// Example route:
router.get("/", protect, authorize("Admin"), getUsers);

module.exports = router;