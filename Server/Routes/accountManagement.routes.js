import express from 'express';
import AccountManagementController from '../Controllers/accountManagement.controller.js'
const router = express.Router();
router.use(express.json());
router.post('/login', async (req, res,next) => {
    AccountManagementController.login(req,res,next);
});
router.get('/forgot_password_:email', (req, res, next) => {
    AccountManagementController.forgotPassword(req, res, next);
});
router.post('/signup', async (req, res, next) => {
    AccountManagementController.signup(req,res,next);
});
router.post('/new_customer_login', async (req, res, next) => {
    AccountManagementController.newCustomerLogin(req,res,next);
});
router.post('/check_temporary_password', (req, res, next) => {
    AccountManagementController.checkTemporaryPassword(req, res, next)
})
export default router;