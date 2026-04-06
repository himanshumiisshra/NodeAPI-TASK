"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NoteService = void 0;
const uuid_1 = require("uuid");
const noteModel_1 = require("../models/noteModel");
class NoteService {
    getAllNotes() {
        return noteModel_1.notesDB;
    }
    getNoteById(id) {
        return noteModel_1.notesDB.find(note => note.id === id);
    }
    createNote(title, content) {
        const newNote = {
            id: (0, uuid_1.v4)(),
            title,
            content,
            createdAt: new Date(),
        };
        noteModel_1.notesDB.push(newNote);
        return newNote;
    }
    updateNote(id, title, content) {
        const noteIndex = noteModel_1.notesDB.findIndex(note => note.id === id);
        if (noteIndex === -1)
            return null;
        noteModel_1.notesDB[noteIndex] = { ...noteModel_1.notesDB[noteIndex], title, content };
        return noteModel_1.notesDB[noteIndex];
    }
    deleteNote(id) {
        const noteIndex = noteModel_1.notesDB.findIndex(note => note.id === id);
        if (noteIndex === -1)
            return false;
        noteModel_1.notesDB.splice(noteIndex, 1);
        return true;
    }
}
exports.NoteService = NoteService;
