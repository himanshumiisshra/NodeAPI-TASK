import { NoteService } from './noteService';
import { notesDB } from '../models/noteModel';

describe('NoteService', () => {
  let noteService: NoteService;

  // Reset the state before each test to ensure test isolation
  beforeEach(() => {
    noteService = new NoteService();
    notesDB.length = 0; // Clears the in-memory array
  });

  describe('createNote', () => {
    it('should create a new note and add it to the database', () => {
      const note = noteService.createNote('Test Title', 'Test Content');

      expect(note).toHaveProperty('id');
      expect(note.title).toBe('Test Title');
      expect(note.content).toBe('Test Content');
      expect(note).toHaveProperty('createdAt');
      expect(notesDB.length).toBe(1);
      expect(notesDB[0].id).toBe(note.id);
    });
  });

  describe('getAllNotes', () => {
    it('should return an empty array initially', () => {
      const notes = noteService.getAllNotes();
      expect(notes).toEqual([]);
    });

    it('should return all created notes', () => {
      noteService.createNote('Note 1', 'Content 1');
      noteService.createNote('Note 2', 'Content 2');

      const notes = noteService.getAllNotes();
      expect(notes.length).toBe(2);
      expect(notes[0].title).toBe('Note 1');
      expect(notes[1].title).toBe('Note 2');
    });
  });

  describe('getNoteById', () => {
    it('should return a note if the ID exists', () => {
      const createdNote = noteService.createNote('Find Me', 'Here I am');
      const foundNote = noteService.getNoteById(createdNote.id);

      expect(foundNote).toBeDefined();
      expect(foundNote?.id).toBe(createdNote.id);
    });

    it('should return undefined if the ID does not exist', () => {
      const foundNote = noteService.getNoteById('non-existent-id');
      expect(foundNote).toBeUndefined();
    });
  });

  describe('updateNote', () => {
    it('should update an existing note successfully', () => {
      const originalNote = noteService.createNote('Old Title', 'Old Content');
      
      const updatedNote = noteService.updateNote(
        originalNote.id, 
        'New Title', 
        'New Content'
      );

      expect(updatedNote).not.toBeNull();
      expect(updatedNote?.title).toBe('New Title');
      expect(updatedNote?.content).toBe('New Content');
      expect(notesDB[0].title).toBe('New Title'); // Verify DB state changed
    });

    it('should return null if trying to update a non-existent note', () => {
      const updatedNote = noteService.updateNote('fake-id', 'Title', 'Content');
      expect(updatedNote).toBeNull();
    });
  });

  describe('deleteNote', () => {
    it('should delete an existing note and return true', () => {
      const noteToKeep = noteService.createNote('Keep', 'This');
      const noteToDelete = noteService.createNote('Delete', 'This');

      const isDeleted = noteService.deleteNote(noteToDelete.id);

      expect(isDeleted).toBe(true);
      expect(notesDB.length).toBe(1);
      expect(notesDB[0].id).toBe(noteToKeep.id);
    });

    it('should return false if trying to delete a non-existent note', () => {
      const isDeleted = noteService.deleteNote('ghost-id');
      expect(isDeleted).toBe(false);
    });
  });
});