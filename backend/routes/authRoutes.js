import express from 'express';
import { login, signup } from '../controllers/AuthController.js';

const router = express.Router();

// Define your authentication routes here

router.post('/login', login);
router.post('/signup', signup);


export default router;