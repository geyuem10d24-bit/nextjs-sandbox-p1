"use client";

interface SearchFormProps {
  searchQuery: string;
  activeTab: string;
  onInputChange: (newInput: string) => void;
  onActiveTabChange: (newActiveTab: string) => void;
}

export default function SearchForm({
  searchQuery,
  activeTab,
  onInputChange,
  onActiveTabChange,
}: SearchFormProps) {
  return (
    <>
      <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm mb-6">
        {/* Real-time Search Box */}
        <div className="mb-4">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onInputChange(e.target.value)}
            placeholder="🔍 Search modules by title..."
            className="w-full bg-slate-50 border border-gray-100 rounded-xl px-4 py-3 text-sm text-gray-800 focus:outline-none focus:border-indigo-500 font-medium"
          />
        </div>

        {/* Filter Tabs Container */}
        <div className="flex flex-wrap gap-2 border-t border-gray-50 pt-4">
          {["All", "Completed", "In Progress", "Not Started"].map((tabName) => (
            <button
              key={tabName}
              onClick={() => onActiveTabChange(tabName)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition duration-150 cursor-pointer ${
                activeTab === tabName
                  ? "bg-indigo-600 text-white shadow-sm"
                  : "bg-slate-50 text-gray-400 hover:bg-slate-100"
              }`}
            >
              {tabName}
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
