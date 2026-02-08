const express = require("express");
const router = express.Router();
const Lead = require("../models/leads");



router.get("/", async (req, res) => {
  try {

    const leads = await Lead.find({ isDeleted: false })
      .populate("assignedTo", "name email")
      .populate("company", "name");

    res.status(200).json(leads);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});



router.get("/:id", async (req, res) => {
  try {

    const lead = await Lead.findOne({
      _id: req.params.id,
      isDeleted: false
    })
    .populate("assignedTo", "name email")
    .populate("company", "name");

    if (!lead) {
      return res.status(404).json({
        message: "Lead not found"
      });
    }

    res.status(200).json(lead);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});



router.post("/", async (req, res) => {
  try {

    if (!req.body.name) {
      return res.status(400).json({
        message: "Name is required"
      });
    }

    const newLead = await Lead.create({
      name: req.body.name,
      email: req.body.email,
      status: req.body.status || "New",
      assignedTo: req.body.assignedTo || null,
      company: req.body.company || null
    });

    const populatedLead =
      await Lead.findById(newLead._id)
      .populate("assignedTo", "name email")
      .populate("company", "name");

    res.status(201).json(populatedLead);

  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});



router.put("/:id", async (req, res) => {
  try {

    const existingLead =
      await Lead.findById(req.params.id);

    if (!existingLead) {
      return res.status(404).json({
        message: "Lead not found"
      });
    }

    existingLead.name = req.body.name ?? existingLead.name;
    existingLead.email = req.body.email ?? existingLead.email;
    existingLead.status = req.body.status ?? existingLead.status;
    existingLead.assignedTo =
      req.body.assignedTo ?? existingLead.assignedTo;
    existingLead.company =
      req.body.company ?? existingLead.company;

    await existingLead.save();

    const updatedLead =
      await Lead.findById(existingLead._id)
      .populate("assignedTo", "name email")
      .populate("company", "name");

    res.status(200).json(updatedLead);

  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});



router.delete("/:id", async (req, res) => {
  try {

    const lead =
      await Lead.findById(req.params.id);

    if (!lead) {
      return res.status(404).json({
        message: "Lead not found"
      });
    }

    lead.isDeleted = true;
    await lead.save();

    res.status(200).json({
      message: "Lead soft deleted"
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
