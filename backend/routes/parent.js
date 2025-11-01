import express from "express";
import { addParent, getParents, updateParent, deleteParent } from "../controller/parentController.js";

const routerParent = express.Router();

routerParent.post("/parent", addParent);       // ➕ Add
routerParent.get("/parent", getParents);       // 📃 Get all
routerParent.put("/:id", updateParent);  // ✏️ Update
routerParent.delete("/:id", deleteParent); // 🗑️ Delete

export default routerParent;
