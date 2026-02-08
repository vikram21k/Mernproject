const express = require("express");
const router = express.Router();
const Company = require("../models/company");


router.get("/", async (req, res) => {
  try {
    const companies = await Company.find();
    res.json(companies);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


router.get("/:id", async (req, res) => {
  try {
    const company = await Company.findById(req.params.id);

    if (!company) {
      return res.status(404).json({ message: "Company not found" });
    }

    res.json(company);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


router.post("/", async (req, res) => {
  const company = new Company({
    name: req.body.name,
    industry: req.body.industry,
    location: req.body.location
  });

  try {
    const newCompany = await company.save();
    res.status(201).json(newCompany);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});


router.put("/:id", async (req, res) => {
  try {
    const company = await Company.findById(req.params.id);

    if (!company) {
      return res.status(404).json({ message: "Company not found" });
    }

    company.name = req.body.name || company.name;
    company.industry = req.body.industry || company.industry;
    company.location = req.body.location || company.location;

    const updatedCompany = await company.save();
    res.json(updatedCompany);

  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});


router.delete("/:id", async (req, res) => {
  try {
    const company = await Company.findById(req.params.id);

    if (!company) {
      return res.status(404).json({ message: "Company not found" });
    }

    await Company.findByIdAndDelete(req.params.id);

    res.json({ message: "Company deleted" });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
