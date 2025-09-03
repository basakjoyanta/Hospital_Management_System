import express from 'express';
import { createBill, getBillByAppointmentId, getAllAppointments } from '../controllers/bill.controllers.js';

const router = express.Router();

// Route to create a new bill
router.post('/createBill', createBill);

// Route to get a bill by appointment ID
router.get('/getBill/:appointmentId', getBillByAppointmentId);

// Route to get all bills
router.get('/getAllBills', getAllAppointments);

export default router;
