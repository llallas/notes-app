import { createContext, useState, useEffect } from "react";

export const NotesContext = createContext();

const STORAGE_KEY = "notes_app_data";

// Load existing notes from localStorage on first render; fall back to an empty array if none exist or JSON is invalid
export function NotesProvider({ children }) {
  const [notes, setNotes] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) return [];

      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  // Sync the notes array to localStorage every time notes state changes
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
    } catch {
      // Storage can be unavailable or full; keep the in-memory state usable.
    }
  }, [notes]);

  // Create a new note object, add it to the top of the list, and return its id so we can navigate to it
  function createNote(initialData = {}) {
    const id =
      globalThis.crypto?.randomUUID?.() ??
      `${Date.now()}-${Math.random().toString(36).slice(2)}`;

    const newNote = {
      id,
      title: initialData.title || "",
      content: initialData.content || "",
      updatedAt: Date.now(),
    };
    setNotes((prev) => [newNote, ...prev]);
    return newNote.id;
  }

  // Update only the matching note by id and refresh its updatedAt timestamp
  function updateNote(id, updates) {
    setNotes((prev) =>
      prev.map((note) =>
        note.id === id ? { ...note, ...updates, updatedAt: Date.now() } : note,
      ),
    );
  }

  // Filter out the deleted note by id
  function deleteNote(id) {
    setNotes((prev) => prev.filter((note) => note.id !== id));
  }

  // Clear all notes from state (which also clears localStorage via useEffect)
  function deleteAllNotes() {
    setNotes([]);
  }

  return (
    <NotesContext.Provider
      value={{
        notes,
        createNote,
        updateNote,
        deleteNote,
        deleteAllNotes,
      }}>
      {children}
    </NotesContext.Provider>
  );
}
