import React from 'react';
import { BookOpen } from 'lucide-react';
import CourseCard from './CourseCard';

const HomePage = ({ courses, calculateProgress, onSelectCourse }) => {
  return (
    <div className="flex flex-col items-center justify-center h-full p-8 text-center max-w-2xl mx-auto">
      <div className="w-24 h-24 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mb-6">
        <BookOpen size={48} />
      </div>
      <h2 className="text-3xl font-bold text-gray-900 mb-4">Welcome to Ed-Tech Learning</h2>
      <p className="text-gray-600 mb-8 text-lg">
        Select a course from the sidebar to begin your journey. Track your progress, master new skills, and explore our comprehensive curriculum.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full text-left">
        {courses.slice(0, 3).map(course => (
          <CourseCard 
            key={course.id}
            course={course}
            progress={calculateProgress(course)}
            onClick={() => onSelectCourse(course.id)}
          />
        ))}
      </div>
    </div>
  );
};

export default HomePage;
