import express from 'express';
import filesController from '../Controllers/files.controller.js';
const router = express.Router();
router.use(express.json());

router.get('/', (req, res, next) => {
    filesController.getAll(req, res, next);
});
router.get('/general_files', (req, res, next) => {
    filesController.getAllGeneral(req, res, next);

});
router.post('/', (req, res, next) => {
    console.log('routes create');
    filesController.create(req, res, next);
});


router.get('/:id', (req, res, next) => {
    filesController.getById(req, res, next)
});


router.put('/:id', (req, res, next) => {
    filesController.update(req, res, next)
});

router.delete('/:id', (req, res, next) => {
    filesController.delete(req, res, next)
});

export default router;