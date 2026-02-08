const mongoose = require("mongoose");

const schema = new mongoose.Schema({
  name: String,
  industry: String,
  location: String,
});

module.exports = mongoose.model("Company", schema);
