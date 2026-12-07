import React from "react";

export default function Dashboard() {
  const student = {
    name: "Prakash",
    courses: [
      {
        id: 1,
        name: "Java Programming",
        instructor: "Mr. Kumar",
        duration: "6 weeks",
        progress: 70,
        image: "/java image.jpg",
        description: "Learn core Java concepts and OOP principles",
      },
      {
        id: 2,
        name: "React Development",
        instructor: "Ms. Anitha",
        duration: "8 weeks",
        progress: 50,
        image: "/react images.png",
        description: "Build modern web apps using React",
      },
      {
        id: 3,
        name: "Database Systems",
        instructor: "Mr. Ravi",
        duration: "5 weeks",
        progress: 80,
        image: "/db-image.jpg",
        description: "Understand SQL and database design",
      },
      {
        id: 4,
        name: "Spring Boot",
        instructor: "Mr. Arjun",
        duration: "7 weeks",
        progress: 40,
        image: "/springboot images.jpg",
        description: "Create REST APIs using Spring Boot",
      },
      {
        id: 5,
        name: "JavaScript Advanced",
        instructor: "Ms. Priya",
        duration: "6 weeks",
        progress: 60,
        image: "/javascript image.jpg",
        description: "Deep dive into JS concepts and async programming",
      },
      {
        id: 6,
        name: "UI/UX Design Basics",
        instructor: "Mr. Suresh",
        duration: "4 weeks",
        progress: 30,
        image: "/UiUx images.png",
        description: "Learn design principles and user experience",
      },
    ],
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      {/* Header */}
      <h1 className="text-3xl font-bold mb-6">Welcome, {student.name} 👋</h1>

      {/* Courses Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {student.courses.map((course) => (
          <div
            key={course.id}
            className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition"
          >
            {/* Image */}
            <img
              src={course.image}
              alt={course.name}
              className="w-full h-40 object-cover"
            />

            {/* Content */}
            <div className="p-4">
              <h2 className="text-xl font-semibold mb-1">{course.name}</h2>

              <p className="text-gray-600 text-sm mb-2">{course.description}</p>

              <p className="text-sm">
                <span className="font-medium">Instructor:</span>{" "}
                {course.instructor}
              </p>

              <p className="text-sm mb-2">
                <span className="font-medium">Duration:</span> {course.duration}
              </p>

              {/* Progress Bar */}
              <div className="mt-2">
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-blue-500 h-2 rounded-full"
                    style={{ width: `${course.progress}%` }}
                  ></div>
                </div>
                <p className="text-xs text-right mt-1">
                  {course.progress}% completed
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
