const router = require("express").Router();
const { protect } = require("../middleware/authMiddleware");
const { authorize } = require("../middleware/roleMiddleware");
const {
  createProject,
  getProjects,
  addMember,
  removeMember
} = require("../controllers/projectController");

// Sirf 'Admin' hi project bana sakta hai ya member add kar sakta hai
router.post("/", protect, authorize("Admin"), createProject);
router.get("/", protect, getProjects);
router.post("/:id/add-member", protect, authorize("Admin"), addMember);
router.post("/:id/remove-member", protect, authorize("Admin"), removeMember);

module.exports = router;