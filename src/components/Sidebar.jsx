import { useState, useContext } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { SquarePen, Sparkles, Search, Settings, Loader2 } from "lucide-react";
import { NotesContext } from "../context/NotesContext";

// Access shared notes array and createNote helper from context
export default function Sidebar() {
  const { notes, createNote } = useContext(NotesContext);
  const navigate = useNavigate();

  // Local state for the search input and quote API request status
  const [search, setSearch] = useState("");
  const [loadingQuote, setLoadingQuote] = useState(false);
  const [quoteError, setQuoteError] = useState("");

  // Derive the filtered list for the sidebar without altering the main notes array in context
  const filteredNotes = notes.filter((note) => {
    const query = search.toLowerCase();
    return (
      note.title.toLowerCase().includes(query) ||
      note.content.toLowerCase().includes(query)
    );
  });

  // Create a blank note and immediately open its URL
  function handleNewNote() {
    const newId = createNote();
    navigate(`/notes/${newId}`);
  }

  // Fetch a random quote from the API and save it as a new note (author = title, quote = content)
  async function handleNewNoteFromQuote() {
    setLoadingQuote(true);
    setQuoteError("");
    try {
      const response = await fetch("https://dummyjson.com/quotes/random");
      if (!response.ok) {
        throw new Error("Failed to fetch quote.");
      }
      const data = await response.json();
      const newId = createNote({
        title: data.author,
        content: data.quote,
      });
      navigate(`/notes/${newId}`);
    } catch {
      // Show an error message and avoid creating an empty note if the request fails
      setQuoteError("Could not load quote. Try again.");
    } finally {
      setLoadingQuote(false);
    }
  }

  function formatDate(timestamp) {
    return new Date(timestamp).toLocaleDateString(undefined, {
      month: "short",
      day: "numeric",
    });
  }

  return (
    <aside className="w-full md:w-80 border-b md:border-b-0 md:border-r border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 flex flex-col md:h-screen md:sticky md:top-0">
      <div className="p-4 border-b border-zinc-200 dark:border-zinc-800 space-y-3">
        <div className="flex items-center justify-between">
          <h1 className="text-lg font-bold tracking-tight">Notes</h1>
          <span className="text-xs text-zinc-500 dark:text-zinc-400">
            {notes.length} {notes.length === 1 ? "note" : "notes"}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={handleNewNote}
            className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium bg-amber-500 hover:bg-amber-600 text-white transition cursor-pointer">
            <SquarePen className="w-3.5 h-3.5" />
            New Note
          </button>

          <button
            type="button"
            onClick={handleNewNoteFromQuote}
            disabled={loadingQuote}
            className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium bg-zinc-200 hover:bg-zinc-300 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-800 dark:text-zinc-100 disabled:opacity-50 transition cursor-pointer disabled:cursor-not-allowed">
            {loadingQuote ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            )}
            {loadingQuote ? "Loading..." : "From Quote"}
          </button>
        </div>

        {quoteError && (
          <p className="text-xs text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950/50 px-2.5 py-1.5 rounded-md">
            {quoteError}
          </p>
        )}

        <div className="relative">
          <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search notes..."
            className="w-full pl-9 pr-3 py-1.5 text-sm rounded-lg bg-zinc-200/70 dark:bg-zinc-800/80 placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-amber-500"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto max-h-64 md:max-h-none p-2 space-y-1">
        {notes.length === 0 ? (
          <div className="text-center py-10 px-4 text-sm text-zinc-500 dark:text-zinc-400">
            No notes yet. Create one above to get started.
          </div>
        ) : filteredNotes.length === 0 ? (
          <div className="text-center py-10 px-4 text-sm text-zinc-500 dark:text-zinc-400">
            No notes match your search.
          </div>
        ) : (
          filteredNotes.map((note) => (
            <NavLink
              key={note.id}
              to={`/notes/${note.id}`}
              className={({ isActive }) =>
                `block px-3 py-2.5 rounded-lg transition ${
                  isActive
                    ? "bg-amber-400/25 dark:bg-amber-500/20 text-zinc-950 dark:text-white"
                    : "hover:bg-zinc-200/60 dark:hover:bg-zinc-800/60"
                }`
              }>
              <div className="font-semibold text-sm truncate">
                {note.title.trim() || "New Note"}
              </div>
              <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                <span className="shrink-0">{formatDate(note.updatedAt)}</span>
                <span className="truncate">
                  {note.content.trim() || "No additional text"}
                </span>
              </div>
            </NavLink>
          ))
        )}
      </div>

      <div className="p-3 border-t border-zinc-200 dark:border-zinc-800">
        <NavLink
          to="/settings"
          className={({ isActive }) =>
            `flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition ${
              isActive
                ? "bg-zinc-200 dark:bg-zinc-800 text-zinc-900 dark:text-white"
                : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200/60 dark:hover:bg-zinc-800/60"
            }`
          }>
          <Settings className="w-4 h-4" />
          Settings
        </NavLink>
      </div>
    </aside>
  );
}
