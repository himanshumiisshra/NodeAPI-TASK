"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NoteController = void 0;
const noteService_1 = require("../services/noteService");
const noteService = new noteService_1.NoteService();
class NoteController {
    createNote = (req, res, next) => {
        try {
            const { title, content } = req.body;
            if (!title || !content) {
                res.status(400).json({ error: 'Title and content are required' });
                return;
            }
            const newNote = noteService.createNote(title, content);
            res.status(201).json(newNote);
        }
        catch (error) {
            next(error);
        }
    };
    getNotes = (req, res, next) => {
        try {
            const notes = noteService.getAllNotes();
            res.status(200).json(notes);
        }
        catch (error) {
            next(error);
        }
    };
    getNoteById = (req, res, next) => {
        try {
            const note = noteService.getNoteById(req.params.id);
            if (!note) {
                res.status(404).json({ error: 'Note not found' });
                return;
            }
            res.status(200).json(note);
        }
        catch (error) {
            next(error);
        }
    };
    updateNote = (req, res, next) => {
        try {
            const { title, content } = req.body;
            const updatedNote = noteService.updateNote(req.params.id, title, content);
            if (!updatedNote) {
                res.status(404).json({ error: 'Note not found' });
                return;
            }
            res.status(200).json(updatedNote);
        }
        catch (error) {
            next(error);
        }
    };
    deleteNote = (req, res, next) => {
        try {
            const isDeleted = noteService.deleteNote(req.params.id);
            if (!isDeleted) {
                res.status(404).json({ error: 'Note not found' });
                return;
            }
            res.status(204).send(); // 204 No Content for successful deletion
        }
        catch (error) {
            next(error);
        }
    };
}
exports.NoteController = NoteController;
