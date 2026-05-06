const router = require("express").Router();
const { protect } = require("../middleware/authMiddleware");
const { authorize } = require("../middleware/roleMiddleware");
const { createTask, getTasks, updateTaskStatus } = require("../controllers/taskController");

router.post("/", protect, authorize("Admin"), createTask);
router.get("/", protect, getTasks);
router.put("/:id/status", protect, updateTaskStatus);

module.exports = router;