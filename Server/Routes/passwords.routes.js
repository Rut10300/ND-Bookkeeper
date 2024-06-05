import dotenv from 'dotenv';
import express from 'express';
import PasswordsController from '../Controllers/passwords.controller.js';
const router = express.Router();
router.use(express.json());

router.get('/', (req, res, next) => {
    PasswordsController.getAll(req, res, next);
});
router.post('/', (req, res, next) => {
    PasswordsController.create(req, res, next);
});
router.post('/:id', (req, res, next) => {
    console.log('routes create');
    PasswordsController.verifyPassword(req, res, next);
});

router.get('/:id', (req, res, next) => {
    PasswordsController.getById(req, res, next)
});

router.put('/:id', (req, res, next) => {
    console.log("kljlk");
    PasswordsController.update(req, res, next)
});

router.delete('/:id', (req, res, next) => {
    PasswordsController.delete(req, res, next)
});

export default router;