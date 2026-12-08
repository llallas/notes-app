import { useContext } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { Trash2, ArrowLeft } from "lucide-react";
import { NotesContext } from "../context/NotesContext";

// Read the dynamic :noteId segment from the URL instead of keeping selectedNote in state
export default function NoteEditor() {
  const { noteId } = useParams();
  const navigate = useNavigate();
  const { notes, updateNote, deleteNote } = useContext(NotesContext);

  // Look up the matching note from NotesContext
  const note = notes.find((item) => item.id === noteId);

  // Handle invalid or deleted note URLs cleanly instead of crashing
  if (!note) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
        <h2 className="text-xl font-semibold mb-2">Note not found</h2>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-5">
          This note may have been deleted or the link is invalid.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium bg-amber-500 hover:bg-amber-600 text-white transition">
          <ArrowLeft className="w-4 h-4" />
          Back to notes
        </Link>
      </div>
    );
  }

  // Remove the note from context and navigate back to the empty index route
  function handleDelete() {
    deleteNote(note.id);
    navigate("/");
  }

  const formattedTimestamp = new Date(note.updatedAt).toLocaleString(
    undefined,
    {
      month: "long",
      day: "numeric",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit",
    },
  );

  return (
    <div className="flex-1 flex flex-col h-full">
      <div className="flex items-center justify-between px-6 py-3 border-b border-zinc-200 dark:border-zinc-800">
        <span className="text-xs text-zinc-500 dark:text-zinc-400">
          Edited {formattedTimestamp}
        </span>

        <button
          type="button"
          onClick={handleDelete}
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/50 transition cursor-pointer">
          <Trash2 className="w-3.5 h-3.5" />
          Delete
        </button>
      </div>

      <div className="flex-1 flex flex-col max-w-3xl w-full mx-auto px-6 py-6">
        <input
          type="text"
          value={note.title}
          onChange={(e) => updateNote(note.id, { title: e.target.value })}
          placeholder="Title"
          className="text-2xl sm:text-3xl font-bold bg-transparent focus:outline-none placeholder-zinc-400 dark:placeholder-zinc-600 mb-4"
        />

        <textarea
          value={note.content}
          onChange={(e) => updateNote(note.id, { content: e.target.value })}
          placeholder="Start writing..."
          className="flex-1 w-full resize-none bg-transparent text-base leading-relaxed focus:outline-none placeholder-zinc-400 dark:placeholder-zinc-600 min-h-[300px]"
        />
      </div>
    </div>
  );
}
