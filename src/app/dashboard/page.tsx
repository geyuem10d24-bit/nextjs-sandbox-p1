"use client";

import React, { useState } from "react";
import Header from "@/components/Header";
import StatCard from "@/components/StatCard";
import { Course } from "@/types/course"; // Import central type

export default function DashboardPage() {
  const [xp, setXp] = useState<number>(0);
  const [hours, setHours] = useState<number>(12);

  // Initialize state with a strictly typed array of Course objects
  const [courses, setCourses] = useState<Course[]>([
    {
      id: "1",
      title: "Lesson 1: Environment Setup",
      difficulty: "Beginner",
      duration: "2 Hours",
      status: "Completed",
    },
    {
      id: "2",
      title: "Lesson 2: Routing & Basic State",
      difficulty: "Beginner",
      duration: "3 Hours",
      status: "Completed",
    },
    {
      id: "3",
      title: "Lesson 3: Component Architecture",
      difficulty: "Beginner",
      duration: "3 Hours",
      status: "In Progress",
    },
    {
      id: "4",
      title: "Lesson 4: Dynamic List Rendering",
      difficulty: "Intermediate",
      duration: "4 Hours",
      status: "Not Started",
    },
  ]);

  const [newTitle, setNewTitle] = useState<string>("");
  const [newDifficulty, setNewDifficulty] = useState<string>("Beginner");

  const handleStudySprint = (): void => {
    setXp(xp + 15);
    setHours(hours + 1);
  };

  // NEW (Step 4): Array push logic via Immutability Spread operator
  const handleAddCourse = (): void => {
    if (newTitle.trim() === "") return; // Validation Guard

    const newCourseItem: Course = {
      id: Date.now().toString(), // Safe unique key identifier
      title: newTitle,
      difficulty: newDifficulty as "Beginner" | "Intermediate" | "Advanced",
      duration: "3 Hours", // Fixed learning module duration placeholder
      status: "Not Started",
    };

    // React State Immutable Update Pattern
    setCourses([...courses, newCourseItem]);

    // Reset Two-Way Binding Forms back to blank placeholders
    setNewTitle("");
    setNewDifficulty("Beginner");
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Header />
      <main className="flex-1 max-w-4xl w-full mx-auto p-6 md:p-8">
        {/* Top Analytical StatCards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
          <StatCard
            title="Hours Invested"
            value={hours}
            emoji="⏱️"
            themeColor="bg-blue-50"
          />
          <StatCard
            title="Experience Points (XP)"
            value={xp}
            emoji="🏆"
            themeColor="bg-amber-50"
          />
        </div>

        {/* Interactive Module Creator Form Panel */}
        <form
          onSubmit={(e) => e.preventDefault()}
          className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm mb-8 flex flex-col md:flex-row items-end gap-4"
        >
          <div className="flex-1 w-full">
            <label className="block text-xs font-black text-gray-400 uppercase tracking-wider mb-2">
              New Module Title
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

          {/* NEW (Step 4): Attached handleAddCourse handler to onClick */}
          <button
            type="button"
            onClick={handleAddCourse}
            className="w-full md:w-auto rounded-xl bg-gray-900 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-gray-800 transition active:scale-95 duration-150 whitespace-nowrap h-[46px]"
          >
            Add Module +
          </button>
        </form>

        {/* Bootcamp Curriculum List Block */}
        <div className="mb-8">
          <h3 className="text-xl font-black text-gray-800 tracking-tight mb-4">
            Your Training Curriculum ({courses.length} Modules)
          </h3>
          <div className="space-y-3">
            {courses.map((course) => (
              <div
                key={course.id}
                className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-indigo-100 transition duration-150"
              >
                <div>
                  <h4 className="font-bold text-gray-800 text-base">
                    {course.title}
                  </h4>
                  <div className="flex items-center gap-3 mt-1.5">
                    <span className="text-xs font-semibold text-gray-400 bg-gray-50 px-2 py-0.5 rounded-md">
                      {course.duration}
                    </span>
                    <span className="text-xs font-semibold text-indigo-500 bg-indigo-50 px-2 py-0.5 rounded-md">
                      {course.difficulty}
                    </span>
                  </div>
                </div>
                <span
                  className={`text-xs font-black px-3 py-1.5 rounded-full text-center max-w-[120px] ${
                    course.status === "Completed"
                      ? "bg-emerald-50 text-emerald-600"
                      : course.status === "In Progress"
                        ? "bg-amber-50 text-amber-600"
                        : "bg-gray-100 text-gray-500"
                  }`}
                >
                  {course.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Action Sprint Control Panel */}
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm text-center">
          <div className="text-3xl mb-2 animate-bounce">⚡ </div>
          <h3 className="text-lg font-bold text-gray-800 mb-1">
            Ready for your next code sprint?
          </h3>
          <p className="text-sm text-gray-400 mb-4 max-w-xs mx-auto">
            Simulate completing a 1-hour coding sprint to increase your training
            metrics instantly.
          </p>
          <button
            onClick={handleStudySprint}
            className="rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700 transition active:scale-95 duration-150"
          >
            Sprint Code 1 Hour
          </button>
        </div>
      </main>
    </div>
  );
}
