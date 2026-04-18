import React, { useState } from "react";
import type { Note } from "../../types/widget";

export const NotesWidget: React.FC = () => {
  const [notes, setNotes] = useState<Note[]>(() => {
    const saved = localStorage.getItem("notes");
    return saved ? JSON.parse(saved) : [];
  });
  const [content, setContent] = useState("");

  const addNote = () => {
    if (!content.trim()) return;
    const newNote: Note = {
      id: Date.now().toString(),
      content,
      createdAt: Date.now(),
    };
    const updated = [...notes, newNote];
    setNotes(updated);
    localStorage.setItem("notes", JSON.stringify(updated));
    setContent("");
  };

  const deleteNote = (id: string) => {
    const updated = notes.filter((n) => n.id !== id);
    setNotes(updated);
    localStorage.setItem("notes", JSON.stringify(updated));
  };

  return (
    <div className="p-4 border rounded-lg">
      <h2 className="text-xl font-bold mb-3">Notes</h2>
      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Write a note..."
        className="w-full p-2 border rounded mb-2 h-20"
      />
      <button
        onClick={addNote}
        className="w-full px-3 py-1 bg-green-500 text-white rounded hover:bg-green-600"
      >
        Save Note
      </button>
      <div className="mt-3 space-y-2">
        {notes.map((note) => (
          <div key={note.id} className="p-2 bg-yellow-50 rounded border">
            <p className="text-sm">{note.content}</p>
            <button
              onClick={() => deleteNote(note.id)}
              className="text-red-500 text-xs mt-1 hover:text-red-700"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
