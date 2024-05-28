import dotenv from 'dotenv';
import express from 'express';
// import passwordsController from '../Controllers/passwords.controller.js';
import AccountManagementController from '../Controllers/accountManagement.controller.js'
const router = express.Router();
router.use(express.json());
router.post('/login', async (req, res,next) => {
    console.log('routes');
    AccountManagementController.login(req,res,next);
});
router.post('/signup', async (req, res, next) => {
    AccountManagementController.signup(req,res,next);
});
router.post('/new_customer_login', async (req, res, next) => {
    console.log("New customer login");
    AccountManagementController.newCustomerLogin(req,res,next);
});
export default router;