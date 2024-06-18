import express from 'express';
import accountManagementController from '../Controllers/accountManagement.controller.js'
const router = express.Router();
router.use(express.json());
router.post('/login', async (req, res, next) => {
    accountManagementController.login(req, res, next);
});
router.get('/forgot_password_:email', (req, res, next) => {
    accountManagementController.forgotPassword(req, res, next);
});
router.post('/signup', async (req, res, next) => {
    accountManagementController.signup(req, res, next);
});
router.post('/new_customer_login', async (req, res, next) => {
    accountManagementController.newCustomerLogin(req, res, next);
});
router.post('/check_temporary_password', (req, res, next) => {
    accountManagementController.checkTemporaryPassword(req, res, next)
})
export default router;