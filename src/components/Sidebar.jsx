import React, { useState, useEffect, useMemo } from 'react';
import { 
  ChevronDown, 
  ChevronRight, 
  CheckCircle, 
  Search, 
  X, 
  Award, 
  Settings 
} from 'lucide-react';
import { getCourseIcon, getProgressForCourse } from '../utils/helpers';

const Sidebar = ({ courses, onSelect, selectedIds, isOpen, onClose, searchQuery, setSearchQuery, completedSubtopics }) => {
  const [expandedTopics, setExpandedTopics] = useState(new Set());

  // Filter logic
  const filteredCourses = useMemo(() => {
    if (!searchQuery) return courses;
    const lowerQuery = searchQuery.toLowerCase();
    
    return courses.map(course => {
      // Check if course title matches
      if (course.title.toLowerCase().includes(lowerQuery)) return course;

      // Check if any topic matches
      const matchingTopics = course.topics.filter(topic => 
        topic.title.toLowerCase().includes(lowerQuery) || 
        topic.subtopics.some(sub => sub.title.toLowerCase().includes(lowerQuery))
      );

      if (matchingTopics.length > 0) {
        return { ...course, topics: matchingTopics };
      }
      return null;
    }).filter(Boolean);
  }, [courses, searchQuery]);

  const toggleTopic = (topicId) => {
    const next = new Set(expandedTopics);
    if (next.has(topicId)) next.delete(topicId);
    else next.add(topicId);
    setExpandedTopics(next);
  };

  // Auto-expand if searching or if selected
  useEffect(() => {
    if (searchQuery) {
      const allTopicIds = filteredCourses.flatMap(c => c.topics.map(t => t.id));
      setExpandedTopics(new Set(allTopicIds));
    } else if (selectedIds.topicId) {
      setExpandedTopics(prev => new Set(prev).add(selectedIds.topicId));
    }
  }, [searchQuery, filteredCourses, selectedIds.topicId]);

  return (
    <div className={`fixed inset-y-0 left-0 z-30 w-72 bg-white border-r border-gray-200 transform transition-transform duration-200 ease-in-out ${isOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 md:static md:flex-shrink-0 flex flex-col`}>
      <div className="p-4 border-b border-gray-100 flex justify-between items-center">
        <h1 className="font-bold text-xl text-indigo-600 flex items-center gap-2">
          <Award className="w-6 h-6" />
          Ed-Tech
        </h1>
        <button onClick={onClose} className="md:hidden p-1 text-gray-500 hover:bg-gray-100 rounded">
          <X size={20} />
        </button>
      </div>

      <div className="p-4 border-b border-gray-100">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input 
            type="text" 
            placeholder="Search courses..." 
            className="w-full pl-9 pr-3 py-2 text-sm border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-2 space-y-2">
        {filteredCourses.length === 0 ? (
          <div className="text-center py-8 text-gray-500 text-sm">
            No courses found
          </div>
        ) : (
          filteredCourses.map(course => {
            const progress = getProgressForCourse(course, completedSubtopics);
            return (
              <div key={course.id} className="mb-4">
                <button 
                  onClick={() => onSelect(course.id)}
                  className={`w-full text-left px-3 py-2 rounded-md mb-1 text-sm font-semibold flex items-start gap-2 transition-colors ${selectedIds.courseId === course.id ? 'bg-indigo-50 text-indigo-700' : 'text-gray-700 hover:bg-gray-50'}`}
                >
                  <div className="mt-0.5">{getCourseIcon(course.title)}</div>
                  <div className="flex-1 overflow-hidden">
                    <span className="truncate block">{course.title}</span>
                    <div className="flex items-center gap-2 mt-1">
                      <div className="flex-1 h-1 bg-gray-200 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-indigo-500 rounded-full transition-all duration-300"
                          style={{ width: `${progress}%` }}
                        ></div>
                      </div>
                      <span className="text-[10px] text-gray-400 font-normal">{progress}%</span>
                    </div>
                  </div>
                </button>
                
                {selectedIds.courseId === course.id && (
                  <div className="ml-2 pl-2 border-l-2 border-indigo-100 space-y-1">
                    {course.topics.map(topic => (
                      <div key={topic.id}>
                        <button 
                          onClick={() => toggleTopic(topic.id)}
                          className="w-full text-left px-2 py-1.5 text-sm text-gray-600 hover:text-indigo-600 flex items-center justify-between group"
                        >
                          <span className="font-medium truncate">{topic.title}</span>
                          {expandedTopics.has(topic.id) ? <ChevronDown size={14} /> : <ChevronRight size={14} className="opacity-0 group-hover:opacity-100" />}
                        </button>
                        
                        {expandedTopics.has(topic.id) && (
                          <div className="ml-3 space-y-0.5 mt-0.5">
                            {topic.subtopics.map(sub => (
                              <button
                                key={sub.id}
                                onClick={() => onSelect(course.id, topic.id, sub.id)}
                                className={`w-full text-left px-3 py-1.5 text-xs rounded flex items-center gap-2 ${selectedIds.subtopicId === sub.id ? 'bg-indigo-100 text-indigo-800 font-medium' : 'text-gray-500 hover:bg-gray-100 hover:text-gray-900'}`}
                              >
                                {completedSubtopics.has(sub.id) ? (
                                  <CheckCircle size={12} className="text-green-500 flex-shrink-0" />
                                ) : (
                                  <div className="w-1.5 h-1.5 rounded-full bg-current opacity-40 flex-shrink-0"></div>
                                )}
                                <span className={`truncate ${completedSubtopics.has(sub.id) ? 'line-through decoration-gray-400 opacity-70' : ''}`}>{sub.title}</span>
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
      
      <div className="p-4 border-t border-gray-200 bg-gray-50">
        <button 
          onClick={() => onSelect('admin')}
          className="flex items-center gap-2 text-sm text-gray-600 hover:text-indigo-600 w-full px-2 py-1 rounded"
        >
          <Settings size={16} />
          <span>Admin Dashboard</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
