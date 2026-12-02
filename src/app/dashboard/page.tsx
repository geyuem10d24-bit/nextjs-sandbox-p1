"use client";

import React, { useState, useEffect } from "react";
import Header from "@/components/Header";
import StatCard from "@/components/StatCard";
import CourseForm from "@/components/CourseForm";
import { Course } from "@/types/course";

export default function DashboardPage() {
  // 1. Initialize placeholders to guarantee server-client matching safety
  const [xp, setXp] = useState<number>(0);
  const [hours, setHours] = useState<number>(0);
  const [courses, setCourses] = useState<Course[]>([]);

  // 🚀 FIXED: Added an initialization safety lock state to prevent effect cascading collisions
  const [isInitialized, setIsInitialized] = useState<boolean>(false);

  const [searchQuery, setSearchQuery] = useState<string>("");
  const [activeTab, setActiveTab] = useState<string>("All");

  // =============================================================
  // 🚀 EFFECT 1: HYDRATE MASTER STATE FROM LOCALSTORAGE ON MOUNT
  // =============================================================
  useEffect(() => {
    const savedXp = localStorage.getItem("devtracker_xp");
    const savedHours = localStorage.getItem("devtracker_hours");
    const savedCourses = localStorage.getItem("devtracker_courses");

    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (savedXp) setXp(Number(savedXp));
    if (savedHours) setHours(Number(savedHours));

    if (savedCourses) {
      setCourses(JSON.parse(savedCourses));
    } else {
      // Initial curriculum seed deployment if storage is completely raw
      setCourses([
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
    }

    // Open the lock after initial data hydration completes successfully
    setIsInitialized(true);
  }, []);

  // =============================================================
  // 🚀 EFFECT 2: AUTOMATICALLY RECORD STATE MODIFICATIONS INTO STORAGE
  // =============================================================
  useEffect(() => {
    //  加上安全双保险：如果锁没开，或者课程数组是空的，绝对不往磁盘乱写数据！
    if (!isInitialized || courses.length === 0) return;

    localStorage.setItem("devtracker_xp", xp.toString());
    localStorage.setItem("devtracker_hours", hours.toString());
    localStorage.setItem("devtracker_courses", JSON.stringify(courses));
  }, [xp, hours, courses, isInitialized]); // Watch state changes along with the safety identifier

  const handleStudySprint = (): void => {
    setXp(xp + 15);
    setHours(hours + 1);
  };

  const handleAddCourse = (title: string, difficulty: string): void => {
    const newCourseItem: Course = {
      id: Date.now().toString(),
      title: title,
      difficulty: difficulty as "Beginner" | "Intermediate" | "Advanced",
      duration: "3 Hours",
      status: "Not Started",
    };
    setCourses([...courses, newCourseItem]);
  };

  const handleDeleteCourse = (targetId: string): void => {
    setCourses(courses.filter((course) => course.id !== targetId));
  };

  // Derived State for data filtering computations
  const filteredCourses = courses.filter((course) => {
    const matchesSearch = course.title
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesTab = activeTab === "All" || course.status === activeTab;
    return matchesSearch && matchesTab;
  });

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

        {/* Module Creator Component */}
        <CourseForm onAddCourse={handleAddCourse} />

        {/* Live Search & Tab Filters Panel */}
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm mb-6">
          <div className="mb-4">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="🔍 Search modules by title..."
              className="w-full bg-slate-50 border border-gray-100 rounded-xl px-4 py-3 text-sm text-gray-800 focus:outline-none focus:border-indigo-500 font-medium"
            />
          </div>

          <div className="flex flex-wrap gap-2 border-t border-gray-50 pt-4">
            {["All", "Completed", "In Progress", "Not Started"].map(
              (tabName) => (
                <button
                  key={tabName}
                  onClick={() => setActiveTab(tabName)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition duration-150 cursor-pointer ${
                    activeTab === tabName
                      ? "bg-indigo-600 text-white shadow-sm"
                      : "bg-slate-50 text-gray-400 hover:bg-slate-100"
                  }`}
                >
                  {tabName}
                </button>
              ),
            )}
          </div>
        </div>

        {/* Dynamic Curriculum List Block */}
        <div className="mb-8">
          <h3 className="text-xl font-black text-gray-800 tracking-tight mb-4">
            Your Training Curriculum ({filteredCourses.length} Match)
          </h3>

          <div className="space-y-3">
            {filteredCourses.map((course) => (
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

                <div className="flex items-center gap-4">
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

                  <button
                    onClick={() => handleDeleteCourse(course.id)}
                    className="text-xs font-bold text-gray-300 hover:text-red-500 transition duration-150 cursor-pointer px-2 py-1"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}

            {filteredCourses.length === 0 && (
              <div className="text-center py-12 bg-white rounded-xl border border-dashed border-gray-200">
                <p className="text-sm font-semibold text-gray-400">
                  No training modules match your search criteria. 🗺️
                </p>
              </div>
            )}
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
