const mongoose = require("mongoose");

const statutoryConfigSchema = new mongoose.Schema({
  country: { type: String, required: true },
  state: { type: String, required: true },
  pfPercentage: Number,
  esiPercentage: Number,
  professionalTax: Number,
  employeeCode: String,
  grossSalary: Number,
  basic: Number,
  hra: Number,
  allowances: Number,

  tax: Number,
  pf: Number,
  esi: Number,
  professionalTax: Number,

  netSalary: Number,
  createdAt: { type: Date, default: Date.now },
});

// Prevent OverwriteModelError
module.exports = mongoose.models.StatutoryConfig || mongoose.model("StatutoryConfig", statutoryConfigSchema);
