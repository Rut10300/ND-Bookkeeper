import express from 'express';
import MessagesController from '../Controllers/messages.controller.js';
const router = express.Router();
router.use(express.json());

router.get('/', (req, res, next) => {
    MessagesController.getAll(req, res, next);
});

router.post('/', (req, res, next) => {
    MessagesController.create(req, res, next);
});


router.get('/:id', (req, res, next) => {
    MessagesController.getById(req, res, next)
});


router.put('/:id', (req, res, next) => {
    MessagesController.update(req, res, next)
});

router.delete('/:id', (req, res, next) => {
    MessagesController.delete(req, res, next)
});

export default router;