import express from "express";
import {
  addCustomer,
  getCustomers,
  updateCustomer,
  deleteCustomer,
  getCustomerById
} from "../controllers/customerController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// CREATE customer
router.post("/", authMiddleware, addCustomer);

// READ all customers
router.get("/", authMiddleware, getCustomers);

// READ single customer
router.get("/:id", authMiddleware, getCustomerById);

// UPDATE customer
router.put("/:id", authMiddleware, updateCustomer);

// DELETE customer
router.delete("/:id", authMiddleware, deleteCustomer);

export default router;


