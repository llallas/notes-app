import { FileText } from "lucide-react";

export default function EmptyState() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center p-8 text-center text-zinc-400 dark:text-zinc-500">
      <FileText className="w-12 h-12 mb-3 stroke-1" />
      <p className="text-base font-medium text-zinc-600 dark:text-zinc-400">
        Select a note or create a new one
      </p>
    </div>
  );
}
