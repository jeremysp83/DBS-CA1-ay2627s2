const reviewModel = require("../models/reviewModel")

const getEligible = async (req, res) => {
  try {
  const {id}=req.user
  const eligible = await reviewModel.getEligible(id);
  res.json({ success: true, eligible });
} catch (err) {
  console.error(err);
  res.status(500).json({ success: false, message: "Server error." });
}
}