export interface Note {
  id: string;
  title: string;
  content: string;
  createdAt: Date;
}

// In-memory data store
export const notesDB: Note[] = [];