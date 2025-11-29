import React from 'react';
import { getCourseIcon, getDifficultyColor } from '../utils/helpers';

const CourseCard = ({ course, progress, onClick }) => {
  return (
    <button 
      onClick={onClick}
      className="p-4 bg-white border border-gray-200 rounded-xl hover:shadow-md transition-shadow hover:border-indigo-300 group flex flex-col"
    >
      <div className="flex items-start justify-between w-full mb-2">
        <div className="text-indigo-600 group-hover:scale-110 transition-transform origin-left">
          {getCourseIcon(course.title)}
        </div>
        <div className={`text-xs inline-block px-2 py-0.5 rounded ${getDifficultyColor(course.difficulty)}`}>
          {course.difficulty}
        </div>
      </div>
      <div className="font-semibold text-gray-900 mb-1 text-left">{course.title}</div>
      
      <div className="w-full mt-auto pt-2">
        <div className="flex justify-between text-xs text-gray-500 mb-1">
          <span>Progress</span>
          <span>{progress}%</span>
        </div>
        <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
          <div className="h-full bg-indigo-500 rounded-full transition-all" style={{ width: `${progress}%` }}></div>
        </div>
      </div>
    </button>
  );
};

export default CourseCard;
