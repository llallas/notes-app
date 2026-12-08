import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
      <p className="text-sm font-semibold text-amber-500 mb-1">404</p>
      <h2 className="text-2xl font-bold mb-2">Page not found</h2>
      <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-5">
        The page you are looking for does not exist.
      </p>
      <Link
        to="/"
        className="px-4 py-2 rounded-lg text-sm font-medium bg-amber-500 hover:bg-amber-600 text-white transition">
        Go to Notes
      </Link>
    </div>
  );
}
