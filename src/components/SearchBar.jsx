import { useState } from "react";
import useAISearch from "../hooks/useAISearch";
import { FaArrowUp } from "react-icons/fa";

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const { result, loading, error, triggerSearch } = useAISearch();

  return (
    <section className="relative min-h-screen bg-linear-to-br from-black via-gray-950 to-gray-900">
      <h1 className="text-zinc-200 pt-30 w-full text-center text-2xl font-semibold xl:text-[36px]">
        What do you want to create?
      </h1>

      <div className="flex justify-center items-start pt-20 px-4 pb-20">
        <div className="w-full max-w-200 bg-white/5 backdrop-blur-xl border border-white/15 shadow-2xl rounded-3xl p-8 space-y-6">
          <div className="relative flex flex-col">
            <textarea
              placeholder="Ask your AI anything..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              rows={3}
              className="w-full bg-white/6 border border-white/20 px-6 py-5 pr-20 rounded-2xl outline-none text-zinc-200 tracking-wide text-[18px] placeholder-white/60 focus:ring-1 focus:ring-white/40 transition-all resize-none overflow-y-auto"
            />
            <button
              onClick={() => {
                triggerSearch(query);
                setQuery("");
              }}
              disabled={loading}
              className="absolute right-4 bottom-5 bg-white text-purple-600 p-3 rounded-xl font-bold active:scale-95 transition-all flex items-center justify-center min-w-12 min-h-12"
            >
              {loading ? <div className="loader"></div> : <FaArrowUp />}
            </button>
          </div>

          <div className="min-h-50 bg-black/20 border border-white/10 rounded-2xl p-6 text-white/90 overflow-hidden relative">
            {loading && !result && (
              <div className="space-y-3">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="h-4 w-full bg-white/10 rounded-full overflow-hidden relative"
                  >
                    <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/20 to-transparent animate-shimmer" />
                  </div>
                ))}
              </div>
            )}

            {error && (
              <p className="text-red-300 font-medium">Error: {error}</p>
            )}

            {result && (
              <p className="leading-relaxed text-[17px] whitespace-pre-wrap animate-in fade-in slide-in-from-top-2 duration-700">
                {result}
              </p>
            )}

            {!loading && !error && !result && (
              <p className="text-white/40 text-center mt-12 italic">
                Your generated response will appear here
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
