import express from "express";
import {
  createContact,
  getAllContacts,
  getContactsByConsultant,
  deleteContact,
} from "../controllers/contactController.js";

const router = express.Router();

router.post("/", createContact);
router.get("/", getAllContacts); 
router.get("/consultant/:consultantId", getContactsByConsultant); 
router.delete("/:id", deleteContact); 

export default router;
