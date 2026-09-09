const express = require("express");
const { authMiddleware, roleMiddleware } = require("../middlewares/authMiddleware"); // Ensure only admin access
const Course = require("../models/Course");
const User = require("../models/User");
const Assessment = require("../models/Assessment");

const router = express.Router();

// Every route in this file is admin-only
router.use(authMiddleware, roleMiddleware(["admin"]));

// Get all courses
router.get("/courses", async (req, res) => {
  try {
    const courses = await Course.findAll();
    res.json(courses);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete a course
router.delete("/courses/:id", async (req, res) => {
  try {
    await Course.destroy({ where: { id: req.params.id } });
    res.json({ message: "Course deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all users
router.get("/users", async (req, res) => {
  try {
    const users = await User.findAll({ attributes: { exclude: ["password"] } });
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete a user
router.delete("/users/:id", async (req, res) => {
  try {
    await User.destroy({ where: { id: req.params.id } });
    res.json({ message: "User deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all assessments
router.get("/assessments", async (req, res) => {
  try {
    const assessments = await Assessment.findAll();
    res.json(assessments);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete an assessment
router.delete("/assessments/:id", async (req, res) => {
  try {
    await Assessment.destroy({ where: { id: req.params.id } });
    res.json({ message: "Assessment deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
