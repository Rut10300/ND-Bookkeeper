import express from 'express';
import SendedFilesController from '../Controllers/sendedFiles.controller.js';
const router = express.Router();
router.use(express.json());

router.get('/', (req, res, next) => {
    SendedFilesController.getAll(req, res, next);
});
router.get('/WHERE_to_id=:to_id',(req, res, next) => {
    console.log("routree");
    SendedFilesController.getByToId(req, res, next)
})
router.post('/', (req, res, next) => {
    SendedFilesController.create(req, res, next);
});



router.get('/:id', (req, res, next) => {
    SendedFilesController.getById(req, res, next)
});


router.put('/:id', (req, res, next) => {
    SendedFilesController.update(req, res, next)
});


router.delete('/:id', (req, res, next) => {
    SendedFilesController.delete(req, res, next)
});

export default router;