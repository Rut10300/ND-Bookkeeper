import express from 'express';
import WardsController from '../Controllers/wards.controller.js';
const router = express.Router();
router.use(express.json());

router.get('/', (req, res, next) => {
    WardsController.getAll(req, res, next);
});

router.post('/', (req, res, next) => {
    console.log('routes create');
    WardsController.create(req, res, next);
});


router.get('/:id', (req, res, next) => {
    WardsController.getById(req, res, next)
});


router.put('/:id', (req, res, next) => {
    WardsController.update(req, res, next)
});

router.delete('/:id', (req, res, next) => {
    WardsController.delete(req, res, next)
});

export default router;