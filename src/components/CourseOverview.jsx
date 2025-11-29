import React from 'react';
import { CheckCircle } from 'lucide-react';
import { getDifficultyColor } from '../utils/helpers';

const CourseOverview = ({ course, progress, onStartLearning }) => {
  return (
    <div className="space-y-6">
      <div className="relative h-48 md:h-64 rounded-xl overflow-hidden">
        <img src={course.coverImageUrl} alt={course.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-6">
          <div>
            <div className={`inline-block px-3 py-1 rounded-full text-xs font-bold mb-2 ${getDifficultyColor(course.difficulty)}`}>
              {course.difficulty}
            </div>
            <h1 className="text-3xl font-bold text-white">{course.title}</h1>
            <p className="text-gray-200 mt-2">{course.subtitle}</p>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-4 bg-white p-4 rounded-lg border border-gray-100 shadow-sm">
        <div className="flex-1">
          <div className="flex justify-between text-sm mb-1">
            <span className="font-medium text-gray-700">Course Progress</span>
            <span className="font-bold text-indigo-600">{progress}%</span>
          </div>
          <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
            <div 
              className="h-full bg-indigo-500 transition-all duration-500 ease-out" 
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h3 className="text-lg font-bold mb-4">About this Course</h3>
        <p className="text-gray-600 mb-6 leading-relaxed">{course.description}</p>
        
        <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
          <CheckCircle size={18} className="text-green-500" />
          What you'll learn
        </h4>
        <ul className="grid md:grid-cols-2 gap-3">
          {course.learningObjectives.map((obj, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
              <span className="mt-1.5 w-1.5 h-1.5 bg-indigo-400 rounded-full flex-shrink-0"></span>
              {obj}
            </li>
          ))}
        </ul>
      </div>

      <div className="text-center pt-4">
        <button 
          onClick={onStartLearning}
          className="px-6 py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition-colors shadow-sm hover:shadow-md"
        >
          Start Learning
        </button>
      </div>
    </div>
  );
};

export default CourseOverview;
