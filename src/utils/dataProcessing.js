// Cover images for courses (preserving original unsplash images)
const COVER_IMAGES = [
  "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1527474305487-b87b222841cc?auto=format&fit=crop&w=800&q=80"
];

// Process courses data to add IDs
export const processCoursesData = (rawCourses) => {
  return rawCourses.map((course, courseIndex) => {
    const courseId = `c${courseIndex + 1}`;
    return {
      ...course,
      id: courseId,
      coverImageUrl: COVER_IMAGES[courseIndex] || COVER_IMAGES[0],
      topics: course.topics.map((topic, topicIndex) => {
        const topicId = `t${courseIndex * 10 + topicIndex + 1}`;
        return {
          ...topic,
          id: topicId,
          subtopics: topic.subtopics.map((subtopic, subIndex) => ({
            ...subtopic,
            id: `s${courseIndex * 100 + topicIndex * 10 + subIndex + 1}`
          }))
        };
      })
    };
  });
};

// Process users data to convert course references
export const processUsersData = (rawUsers) => {
  return rawUsers.map(user => ({
    ...user,
    enrolledCourses: user.enrolledCourses?.map(id => `c${id}`) || [],
    authoredCourses: user.authoredCourses?.map(id => `c${id}`) || [],
    progress: user.progress ? Object.fromEntries(
      Object.entries(user.progress).map(([key, value]) => [`c${key}`, value])
    ) : {}
  }));
};
