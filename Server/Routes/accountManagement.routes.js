import dotenv from 'dotenv';
import express from 'express';
// import passwordsController from '../Controllers/passwords.controller.js';
import accountManagementController from '../Controllers/accountManagement.controller.js'
const router = express.Router();
router.use(express.json());
router.post('/login', async (req, res,next) => {
    console.log('routes');
    accountManagementController.login(req,res,next);
});
router.post('/signup', async (req, res, next) => {
    accountManagementController.signup(req,res,next);
});
router.post('/new_customer_login', async (req, res, next) => {
    console.log("New customer login");
    accountManagementController.newCustomerLogin(req,res,next);
});
export default router;