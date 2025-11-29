import React, { useState, useEffect, useMemo } from 'react';

// Import components
import { 
  Sidebar, 
  AdminDashboard, 
  CourseOverview, 
  SubtopicContent, 
  HomePage, 
  Breadcrumbs,
  MobileHeader 
} from './components';

// Import utilities
import { getProgressForCourse } from './utils/helpers';
import { processCoursesData, processUsersData } from './utils/dataProcessing';

// Import data from JSON files
import coursesData from './data/courses.json';
import usersData from './data/users.json';

// Process initial data
const INITIAL_COURSES = processCoursesData(coursesData.courses);
const INITIAL_USERS = processUsersData(usersData.users);

export default function App() {
  // State
  const [courses] = useState(INITIAL_COURSES);
  const [users] = useState(INITIAL_USERS);
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Navigation State
  const [view, setView] = useState('home'); // 'home', 'course', 'admin'
  const [activeIds, setActiveIds] = useState({ courseId: null, topicId: null, subtopicId: null });
  
  // Persistence (Simulated)
  const [completedSubtopics, setCompletedSubtopics] = useState(() => {
    try {
      const saved = localStorage.getItem('edu-progress');
      return saved ? new Set(JSON.parse(saved)) : new Set();
    } catch {
      return new Set();
    }
  });

  // Effects
  useEffect(() => {
    const arr = Array.from(completedSubtopics);
    localStorage.setItem('edu-progress', JSON.stringify(arr));
  }, [completedSubtopics]);

  // Derived Data
  const selectedCourse = useMemo(() => courses.find(c => c.id === activeIds.courseId), [courses, activeIds.courseId]);
  const selectedTopic = useMemo(() => selectedCourse?.topics.find(t => t.id === activeIds.topicId), [selectedCourse, activeIds.topicId]);
  const selectedSubtopic = useMemo(() => selectedTopic?.subtopics.find(s => s.id === activeIds.subtopicId), [selectedTopic, activeIds.subtopicId]);

  // Actions
  const handleNav = (courseId, topicId = null, subtopicId = null) => {
    if (courseId === 'admin') {
      setView('admin');
      setActiveIds({ courseId: null, topicId: null, subtopicId: null });
    } else {
      setView('course');
      setActiveIds({ courseId, topicId, subtopicId });
    }
    // Close sidebar on mobile after selection
    if (window.innerWidth < 768) setSidebarOpen(false);
  };

  const toggleCompletion = (subId) => {
    const next = new Set(completedSubtopics);
    if (next.has(subId)) next.delete(subId);
    else next.add(subId);
    setCompletedSubtopics(next);
  };

  const calculateProgress = (course) => getProgressForCourse(course, completedSubtopics);

  // Render Logic
  return (
    <div className="flex h-screen bg-gray-50 text-gray-900 font-sans overflow-hidden">
      
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-20 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <Sidebar 
        courses={courses}
        onSelect={handleNav}
        selectedIds={activeIds}
        isOpen={isSidebarOpen}
        onClose={() => setSidebarOpen(false)}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        completedSubtopics={completedSubtopics}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* Top Header Mobile */}
        <MobileHeader onOpenSidebar={() => setSidebarOpen(true)} />

        {/* Dynamic Content */}
        <main className="flex-1 overflow-y-auto">
          {view === 'admin' ? (
            <AdminDashboard users={users} courses={courses} />
          ) : !selectedCourse ? (
            <HomePage 
              courses={courses}
              calculateProgress={calculateProgress}
              onSelectCourse={handleNav}
            />
          ) : (
            <div className="max-w-4xl mx-auto p-4 md:p-8">
              {/* Breadcrumbs */}
              <Breadcrumbs 
                course={selectedCourse}
                topic={selectedTopic}
                onNavigate={handleNav}
              />

              {/* Course Overview or Subtopic Content */}
              {!selectedSubtopic ? (
                <CourseOverview 
                  course={selectedCourse}
                  progress={calculateProgress(selectedCourse)}
                  onStartLearning={() => handleNav(
                    selectedCourse.id, 
                    selectedCourse.topics[0].id, 
                    selectedCourse.topics[0].subtopics[0].id
                  )}
                />
              ) : (
                <SubtopicContent 
                  topic={selectedTopic}
                  subtopic={selectedSubtopic}
                  isCompleted={completedSubtopics.has(selectedSubtopic.id)}
                  onToggleCompletion={() => toggleCompletion(selectedSubtopic.id)}
                  onBack={() => handleNav(selectedCourse.id)}
                />
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
