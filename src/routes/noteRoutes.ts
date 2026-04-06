import { Router } from 'express';
import { NoteController } from '../controllers/noteController';

const router = Router();
const noteController = new NoteController();

router.post('/', noteController.createNote);
router.get('/', noteController.getNotes);
router.get('/:id', noteController.getNoteById);
router.put('/:id', noteController.updateNote);
router.delete('/:id', noteController.deleteNote);

export default router;