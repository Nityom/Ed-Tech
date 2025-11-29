import { Database, BarChart, Layout, BookOpen } from 'lucide-react';

export const getCourseIcon = (title, size = 20) => {
  if (title.includes('Data') || title.includes('Algorithms')) return <Database size={size} />;
  if (title.includes('Machine Learning')) return <BarChart size={size} />;
  if (title.includes('Web') || title.includes('Full Stack')) return <Layout size={size} />;
  return <BookOpen size={size} />;
};

export const getDifficultyColor = (difficulty) => {
  switch (difficulty) {
    case 'BEGINNER': return 'bg-green-100 text-green-800';
    case 'INTERMEDIATE': return 'bg-yellow-100 text-yellow-800';
    case 'ADVANCED': return 'bg-red-100 text-red-800';
    default: return 'bg-gray-100 text-gray-800';
  }
};

export const getProgressForCourse = (course, completedSet) => {
  if (!course || !course.topics) return 0;
  const allSubIds = course.topics.flatMap(t => t.subtopics.map(s => s.id));
  if (allSubIds.length === 0) return 0;
  const completedCount = allSubIds.filter(id => completedSet.has(id)).length;
  return Math.round((completedCount / allSubIds.length) * 100);
};
