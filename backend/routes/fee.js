// routes/fee.js
import express from "express";
import Fee from "../modals/feeModel.js";
import { createFee } from "../controller/feeController.js";

const routerFee = express.Router();



routerFee.post('/fee',createFee)

// ================== Get all fees ==================

routerFee.get("/fees", async (req, res) => {
  try {
    const fees = await Fee.find().populate("studentId", "name class grade");
    res.json(fees);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});




// ================== Update fee ==================
routerFee.put("/fees/:id", async (req, res) => {
  try {
    const updatedData = {
      ...req.body,
      paid: req.body.remainingAmount == 0 // auto update paid status
    };

    const fee = await Fee.findByIdAndUpdate(req.params.id, updatedData, { new: true });
    if (!fee) return res.status(404).json({ error: "Fee not found" });

    res.json(fee);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// ================== Delete fee ==================
routerFee.delete("/fees/:id", async (req, res) => {
  try {
    const deleted = await Fee.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Fee not found" });

    res.json({ success: true, message: "Fee deleted successfully" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

export default routerFee;
