const express = require("express");
const router = express.Router();

const Lead = require("../models/leads");
const Task = require("../models/task");

router.get("/", async (req, res) => {
  try {
    
    const totalLeads = await Lead.countDocuments({
      isDeleted: false,
    });

    const qualifiedLeads = await Lead.countDocuments({
      status: "Qualified",
      isDeleted: false,
    });

    
    const today = new Date();

    const todayStart = new Date(
      today.getFullYear(),
      today.getMonth(),
      today.getDate(),
      0,
      0,
      0,
      0
    );

    const todayEnd = new Date(
      today.getFullYear(),
      today.getMonth(),
      today.getDate(),
      23,
      59,
      59,
      999
    );

    
    const tasksDueToday = await Task.countDocuments({
      dueDate: { $gte: todayStart, $lte: todayEnd },
      status: { $ne: "Done" },
      isDeleted: false,
    });

 
    const completedTasks = await Task.countDocuments({
      status: "Done",
      isDeleted: false,
    });

    res.json({
      totalLeads,
      qualifiedLeads,
      tasksDueToday,
      completedTasks,
    });
  } catch (error) {
    console.error("Dashboard error:", error);
    res.status(500).json({ message: "Dashboard error" });
  }
});

module.exports = router;
