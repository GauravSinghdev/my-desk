"use client";
import { useEffect, useState } from "react";

const STORAGE_KEY = "notepad_content";

export default function NotepadComp() {
  const [content, setContent] = useState("");
  const [saved, setSaved] = useState<null | boolean>(null); // null = untouched, false = unsaved, true = saved

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      setContent(stored);
      setSaved(true);
    }
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setContent(e.target.value);
    setSaved(false);
  };

  const handleSave = () => {
    localStorage.setItem(STORAGE_KEY, content);
    setSaved(true);
  };

  const handleDlt = () => {
    localStorage.removeItem(STORAGE_KEY);
    setContent("");
    setSaved(null);
  };

  return (
    <div className="flex flex-col w-full h-full">
      <div className="flex justify-end px-2 pb-1 h-5">
        {saved === true && (
          <span className="text-xs text-slate-500">✓ Saved</span>
        )}
        {saved === false && <span />}
      </div>

      <textarea
        className="w-full h-full bg-transparent text-white resize-none outline-none leading-relaxed placeholder:text-slate-600 p-2 overflow-y-auto scrollbar-thin scrollbar-thumb-zinc-600 scrollbar-track-transparent hover:scrollbar-thumb-pink-300"
        placeholder="Start typing your notes..."
        value={content}
        onChange={handleChange}
        spellCheck={false}
      />
      <div className="absolute bottom-10 right-15 flex gap-2">
        <div
          onClick={handleDlt}
          className="bg-red-400 px-1 cursor-pointer text-black text-sm"
        >
          Clear All
        </div>
        <div
          onClick={handleSave}
          className="bg-green-400 px-1 cursor-pointer text-black text-sm"
        >
          Save
        </div>
      </div>
    </div>
  );
}
