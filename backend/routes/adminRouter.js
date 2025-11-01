// routes/adminRoutes.js
import Admin from "../modals/adminModel.js";
import express from "express";
import { getAdmins,  loginUser, registerAdmin } from "../controller/adminController.js";

const routerAdmin = express.Router();

// POST /api/admin/register

routerAdmin.post('/admin',registerAdmin);
routerAdmin.get('/admin',getAdmins);
routerAdmin.post('/login',loginUser);


 // ===== Delete Admin =====
routerAdmin.delete('/:id',async(req,res)=>{
   
 console.log("DELETE request received for class id:", req.params.id);
  try {
    const deletedClass = await Admin.findByIdAndDelete(req.params.id);
    if (!deletedClass) {
      console.log("Classs not found!");
      return res.status(404).json({ message: "Not found" });
    }
   console.log(message)
    res.json({ message: "Deleted successfully" });
  } catch (err) {
    console.log(err.message)
    console.error("Delete error:", err.message);
    res.status(500).json({ message: err.message });
  }

})

export default routerAdmin;
