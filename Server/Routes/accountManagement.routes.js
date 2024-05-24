import dotenv from 'dotenv';
import express from 'express';
import passwordsController from '../Controllers/passwords.controller.js';

const router = express.Router();
router.use(express.json());
router.post('/login', async (req, res,next) => {
    console.log('routes');
    passwordsController.checkPassword(req,res,next);
});
export default router;