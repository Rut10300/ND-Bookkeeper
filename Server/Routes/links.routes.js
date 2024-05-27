import express from 'express';
import linksController from '../Controllers/links.controller.js';
const router = express.Router();
router.use(express.json());

router.get('/', (req, res, next) => {
    linksController.getAll(req, res, next);
});

router.post('/', (req, res, next) => {
    console.log('routes create');
    linksController.create(req, res, next);
});


router.get('/:id', (req, res, next) => {
    linksController.getById(req, res, next)
});


router.put('/:id', (req, res, next) => {
    linksController.update(req, res, next)
});

router.delete('/:id', (req, res, next) => {
    linksController.delete(req, res, next)
});

export default router;