import { useState } from "react";

interface CourseFormProps {
  onAddCourse: (title: string, difficulty: string) => void;
}

export default function CourseForm({ onAddCourse }: CourseFormProps) {
  const [newTitle, setNewTitle] = useState<string>("");
  const [newDifficulty, setNewDifficulty] = useState<string>("Beginner");

  return (
    <form className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm mb-8 flex flex-col md:flex-row items-end gap-4">
      <div className="flex-1 w-full">
        <label className="block text-xs font-black text-gray-400 uppercase tracking-wider mb-2">
          new Module Title
        </label>
        <input
          type="text"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          placeholder="e.g., Lesson 5: Controlled Forms"
          className="w-full bg-slate-50 border border-gray-100 rounded-xl px-4 py-3 text-sm text-gray-800 focus:outline-none focus:border-indigo-500 font-medium"
        />
      </div>

      <div className="w-full md:w-48">
        <label className="block text-xs font-black text-gray-400 uppercase tracking-wider mb-2">
          Difficulty
        </label>
        <select
          value={newDifficulty}
          onChange={(e) => setNewDifficulty(e.target.value)}
          className="w-full bg-slate-50 border border-gray-100 rounded-xl px-4 py-3 text-sm text-gray-800 focus:outline-none focus:border-indigo-500 font-semibold"
        >
          <option value="Beginner">Beginner</option>
          <option value="Intermediate">Intermediate</option>
          <option value="Advanced">Advanced</option>
        </select>
      </div>

      <button
        type="button"
        onClick={() => onAddCourse(newTitle, newDifficulty)}
        className="w-full md:w-auto rounded-xl bg-gray-900 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-gray-800 transition active:scale-95 duration-150 whitespace-nowrap h-[46px]"
      >
        Add Module +
      </button>
    </form>
  );
}
