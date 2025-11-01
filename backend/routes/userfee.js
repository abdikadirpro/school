import express from "express";
import { addFeeUser, getUserfee } from "../controller/userfeeController.js";

const routerUserfee = express.Router();



// POST add new fee user
routerUserfee.post("/userfee", addFeeUser);
routerUserfee.get("/userfee", getUserfee);


export default routerUserfee;
