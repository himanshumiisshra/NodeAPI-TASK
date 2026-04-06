import { v4 as uuidv4 } from 'uuid';
import { Note, notesDB } from '../models/noteModel';

export class NoteService {
  public getAllNotes(): Note[] {
    return notesDB;
  }

  public getNoteById(id: string): Note | undefined {
    return notesDB.find(note => note.id === id);
  }

  public createNote(title: string, content: string): Note {
    const newNote: Note = {
      id: uuidv4(),
      title,
      content,
      createdAt: new Date(),
    };
    notesDB.push(newNote);
    return newNote;
  }

  public updateNote(id: string, title: string, content: string): Note | null {
    const noteIndex = notesDB.findIndex(note => note.id === id);
    if (noteIndex === -1) return null;

    notesDB[noteIndex] = { ...notesDB[noteIndex], title, content };
    return notesDB[noteIndex];
  }

  public deleteNote(id: string): boolean {
    const noteIndex = notesDB.findIndex(note => note.id === id);
    if (noteIndex === -1) return false;

    notesDB.splice(noteIndex, 1);
    return true;
  }
}