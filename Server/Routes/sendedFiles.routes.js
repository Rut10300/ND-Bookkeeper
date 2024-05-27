import express from 'express';
import sendedFilesController from '../Controllers/sendedFiles.controller.js';
const router = express.Router();
router.use(express.json());

router.get('/', (req, res, next) => {
    sendedFilesController.getAll(req, res, next);
});

router.post('/', (req, res, next) => {
    console.log('routes create');
    sendedFilesController.create(req, res, next);
});


router.get('/:id', (req, res, next) => {
    sendedFilesController.getById(req, res, next)
});


router.put('/:id', (req, res, next) => {
    sendedFilesController.update(req, res, next)
});

router.delete('/:id', (req, res, next) => {
    sendedFilesController.delete(req, res, next)
});

export default router;