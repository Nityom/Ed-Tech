import React from 'react';
import { CheckCircle, Circle } from 'lucide-react';
import ContentRenderer from './ContentRenderer';

const SubtopicContent = ({ topic, subtopic, isCompleted, onToggleCompletion, onBack }) => {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between mb-6 border-b border-gray-200 pb-4">
        <div>
          <h2 className="text-xs font-bold text-indigo-600 uppercase tracking-wide mb-1">
            {topic.title}
          </h2>
          <h1 className="text-2xl font-bold text-gray-900">
            {subtopic.title}
          </h1>
        </div>
        <button 
          onClick={onToggleCompletion}
          className={`flex items-center gap-2 px-4 py-2 rounded-full border transition-all ${
            isCompleted 
              ? 'bg-green-50 border-green-200 text-green-700' 
              : 'bg-white border-gray-200 text-gray-500 hover:border-indigo-300'
          }`}
        >
          {isCompleted ? (
            <>
              <CheckCircle size={18} className="fill-current" />
              <span className="text-sm font-bold">Completed</span>
            </>
          ) : (
            <>
              <Circle size={18} />
              <span className="text-sm font-medium">Mark as Done</span>
            </>
          )}
        </button>
      </div>

      <div className="bg-white rounded-xl p-6 md:p-8 shadow-sm border border-gray-100 min-h-[500px]">
        <ContentRenderer content={subtopic.content} />
      </div>

      {/* Navigation Footer */}
      <div className="mt-8 flex justify-between gap-4">
        <button 
          onClick={onBack}
          className="text-indigo-600 text-sm font-medium hover:underline"
        >
          &larr; Back to Course Overview
        </button>
      </div>
    </div>
  );
};

export default SubtopicContent;
