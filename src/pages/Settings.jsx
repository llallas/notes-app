import { useState, useContext } from "react";
import { Sun, Moon, Trash2 } from "lucide-react";
import { ThemeContext } from "../context/ThemeContext";
import { NotesContext } from "../context/NotesContext";

export default function Settings() {
  const { theme, setTheme } = useContext(ThemeContext);
  const { notes, deleteAllNotes } = useContext(NotesContext);
  // Track whether the user has clicked "Delete all notes" once to show the confirmation buttons
  const [confirmDelete, setConfirmDelete] = useState(false);

  function handleConfirmDeleteAll() {
    deleteAllNotes();
    setConfirmDelete(false);
  }

  return (
    <div className="flex-1 max-w-2xl w-full mx-auto px-6 py-8 space-y-8">
      <div>
        <h2 className="text-2xl font-bold">Settings</h2>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
          Manage your appearance preferences and local storage data.
        </p>
      </div>

      <section className="p-5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-950/50 space-y-4">
        <div>
          <h3 className="text-base font-semibold">Appearance</h3>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            Choose between light and dark mode.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 max-w-xs">
          <button
            type="button"
            onClick={() => setTheme("light")}
            className={`flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border text-sm font-medium transition cursor-pointer ${
              theme === "light"
                ? "border-amber-500 bg-amber-500/10 text-amber-700 dark:text-amber-400"
                : "border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-800"
            }`}>
            <Sun className="w-4 h-4" />
            Light
          </button>

          <button
            type="button"
            onClick={() => setTheme("dark")}
            className={`flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border text-sm font-medium transition cursor-pointer ${
              theme === "dark"
                ? "border-amber-500 bg-amber-500/15 text-amber-400"
                : "border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-800"
            }`}>
            <Moon className="w-4 h-4" />
            Dark
          </button>
        </div>
      </section>

      <section className="p-5 rounded-xl border border-red-200 dark:border-red-900/50 bg-red-50/40 dark:bg-red-950/20 space-y-4">
        <div>
          <h3 className="text-base font-semibold text-red-700 dark:text-red-400">
            Danger Zone
          </h3>
          <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-0.5">
            Permanently remove all {notes.length} stored{" "}
            {notes.length === 1 ? "note" : "notes"} from this browser.
          </p>
        </div>

        {!confirmDelete ? (
          <button
            type="button"
            disabled={notes.length === 0}
            onClick={() => setConfirmDelete(true)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium bg-red-600 hover:bg-red-700 text-white disabled:opacity-40 transition cursor-pointer disabled:cursor-not-allowed">
            <Trash2 className="w-4 h-4" />
            Delete all notes
          </button>
        ) : (
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-sm font-medium text-red-700 dark:text-red-400">
              Are you sure? This cannot be undone.
            </span>
            <button
              type="button"
              onClick={handleConfirmDeleteAll}
              className="px-3.5 py-1.5 rounded-lg text-sm font-medium bg-red-600 hover:bg-red-700 text-white transition cursor-pointer">
              Yes, delete everything
            </button>
            <button
              type="button"
              onClick={() => setConfirmDelete(false)}
              className="px-3.5 py-1.5 rounded-lg text-sm font-medium bg-zinc-200 hover:bg-zinc-300 dark:bg-zinc-800 dark:hover:bg-zinc-700 transition cursor-pointer">
              Cancel
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
