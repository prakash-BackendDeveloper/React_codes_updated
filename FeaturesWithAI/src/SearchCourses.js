import React, { useState } from "react";

export default function SearchCourses() {
  const [search, setSearch] = useState("");

  const courses = [
    { id: 1, name: "Java Programming" },
    { id: 2, name: "React Development" },
    { id: 3, name: "Database Systems" },
    { id: 4, name: "Spring Boot" },
    { id: 5, name: "JavaScript Advanced" },
    { id: 6, name: "UI/UX Design" },
  ];

  // Filter logic (case-insensitive)
  const filteredCourses = courses.filter((course) =>
    course.name.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-2xl font-bold mb-4">Course Search 🔍</h1>

      {/* Search Input */}
      <input
        type="text"
        placeholder="Search courses..."
        className="w-full p-2 border rounded mb-4"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Results */}
      <div className="space-y-2">
        {filteredCourses.length > 0 ? (
          filteredCourses.map((course) => (
            <div key={course.id} className="bg-white p-3 rounded shadow">
              {course.name}
            </div>
          ))
        ) : (
          <p className="text-red-500">No results found</p>
        )}
      </div>
    </div>
  );
}
