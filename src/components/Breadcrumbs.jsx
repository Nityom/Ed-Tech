import React from 'react';
import { ChevronRight } from 'lucide-react';

const Breadcrumbs = ({ course, topic, onNavigate }) => {
  return (
    <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6 overflow-hidden whitespace-nowrap">
      <button onClick={() => onNavigate(course.id)} className="hover:text-indigo-600">Courses</button>
      <ChevronRight size={14} />
      <span className="font-medium text-gray-900 truncate">{course.title}</span>
      {topic && (
        <>
          <ChevronRight size={14} />
          <span className="truncate">{topic.title}</span>
        </>
      )}
    </nav>
  );
};

export default Breadcrumbs;
