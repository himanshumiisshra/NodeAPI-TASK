import { Request, Response, NextFunction } from 'express';
import { NoteService } from '../services/noteService';

const noteService = new NoteService();

export class NoteController {
  public createNote = (req: Request, res: Response, next: NextFunction): void => {
    try {
      const { title, content } = req.body;
      if (!title || !content) {
        res.status(400).json({ error: 'Title and content are required' });
        return;
      }
      const newNote = noteService.createNote(title, content);
      res.status(201).json(newNote);
    } catch (error) {
      next(error);
    }
  };

  public getNotes = (req: Request, res: Response, next: NextFunction): void => {
    try {
      const notes = noteService.getAllNotes();
      res.status(200).json(notes);
    } catch (error) {
      next(error);
    }
  };

  public getNoteById = (req: Request, res: Response, next: NextFunction): void => {
    try {
      const note = noteService.getNoteById(req.params.id);
      if (!note) {
        res.status(404).json({ error: 'Note not found' });
        return;
      }
      res.status(200).json(note);
    } catch (error) {
      next(error);
    }
  };

  public updateNote = (req: Request, res: Response, next: NextFunction): void => {
    try {
      const { title, content } = req.body;
      const updatedNote = noteService.updateNote(req.params.id, title, content);
      if (!updatedNote) {
        res.status(404).json({ error: 'Note not found' });
        return;
      }
      res.status(200).json(updatedNote);
    } catch (error) {
      next(error);
    }
  };

  public deleteNote = (req: Request, res: Response, next: NextFunction): void => {
    try {
      const isDeleted = noteService.deleteNote(req.params.id);
      if (!isDeleted) {
        res.status(404).json({ error: 'Note not found' });
        return;
      }
      res.status(204).send(); // 204 No Content for successful deletion
    } catch (error) {
      next(error);
    }
  };
}