# EduFlex - Interactive Learning Platform

A modern, responsive e-learning platform built with React and Vite. EduFlex provides an intuitive interface for browsing courses, tracking progress, and consuming educational content with rich markdown support.

![EduFlex](https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80)

## 🚀 Features

### Course Management
- **Hierarchical Course Structure**: Courses → Topics → Subtopics
- **Rich Content Rendering**: Full markdown support with syntax-highlighted code blocks
- **Progress Tracking**: Track completion status for each subtopic
- **Persistent Progress**: Progress is saved to localStorage automatically

### User Interface
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Collapsible Sidebar**: Navigate through courses with an intuitive tree structure
- **Search Functionality**: Quickly find courses, topics, or subtopics
- **Beautiful UI**: Modern design with Tailwind CSS styling

### Admin Dashboard
- **User Overview**: View all registered students and teachers
- **Progress Monitoring**: See individual user progress across courses
- **Role Management**: Distinguish between students and teachers

## 📁 Project Structure

```
my-project/
├── public/                     # Static assets
├── src/
│   ├── components/             # React components
│   │   ├── AdminDashboard.jsx  # User administration table
│   │   ├── Breadcrumbs.jsx     # Navigation breadcrumbs
│   │   ├── ContentRenderer.jsx # Markdown renderer with code highlights
│   │   ├── CourseCard.jsx      # Course card for home page
│   │   ├── CourseOverview.jsx  # Course details and objectives
│   │   ├── HomePage.jsx        # Welcome page with course grid
│   │   ├── MobileHeader.jsx    # Mobile navigation header
│   │   ├── Sidebar.jsx         # Main navigation sidebar
│   │   ├── SubtopicContent.jsx # Lesson content display
│   │   └── index.js            # Component exports
│   ├── data/
│   │   ├── courses.json        # Course content data
│   │   └── users.json          # User data
│   ├── utils/
│   │   ├── dataProcessing.js   # Data transformation functions
│   │   └── helpers.jsx         # Utility functions (icons, colors, progress)
│   ├── App.jsx                 # Main application component
│   ├── App.css                 # Application styles
│   ├── index.css               # Global styles with Tailwind
│   └── main.jsx                # Application entry point
├── index.html                  # HTML template
├── package.json                # Dependencies and scripts
├── vite.config.js              # Vite configuration
├── eslint.config.js            # ESLint configuration
├── tailwind.config.js          # Tailwind CSS configuration (if present)
├── vercel.json                 # Vercel deployment config
└── netlify.toml                # Netlify deployment config
```

## 🛠️ Technologies Used

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **React Markdown** - Markdown rendering
- **Lucide React** - Icon library
- **localStorage** - Client-side data persistence

## 📦 Installation

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd my-project
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   ```
   http://localhost:5173
   ```

## 📜 Available Scripts

| Command | Description |
|-------------------|----------------------------------|
| `npm run dev`     | Start development server         |
| `npm run build`   | Build for production             |
| `npm run preview` | Preview production build locally |
| `npm run lint`    | Run ESLint for code quality      |

## 🎨 Component Overview

### Core Components

#### `App.jsx`
The main application component that manages:
- Global state (courses, users, navigation)
- Progress tracking with localStorage persistence
- View routing (home, course, admin)

#### `Sidebar.jsx`
Navigation component featuring:
- Course tree with expandable topics
- Search functionality with real-time filtering
- Progress indicators for each course
- Admin dashboard access

#### `ContentRenderer.jsx`
Markdown rendering component with:
- Syntax-highlighted code blocks
- Custom styled blockquotes
- Responsive typography

#### `CourseOverview.jsx`
Course landing page displaying:
- Cover image with gradient overlay
- Difficulty badge
- Learning objectives
- Progress bar
- "Start Learning" button

#### `SubtopicContent.jsx`
Lesson view component with:
- Topic/subtopic header
- Completion toggle button
- Rendered markdown content
- Navigation back to course overview

#### `AdminDashboard.jsx`
User management table showing:
- User details (name, email, avatar)
- Role badges (student/teacher)
- Enrolled courses
- Progress overview with visual bars

### Utility Modules

#### `helpers.jsx`
- `getCourseIcon()` - Returns appropriate icon based on course title
- `getDifficultyColor()` - Returns Tailwind classes for difficulty badges
- `getProgressForCourse()` - Calculates completion percentage

#### `dataProcessing.js`
- `processCoursesData()` - Transforms raw course data with generated IDs
- `processUsersData()` - Transforms user data with course ID references

## 📊 Data Structure

### Course Schema
```json
{
  "title": "Course Title",
  "subtitle": "Course Subtitle",
  "description": "Full description...",
  "difficulty": "BEGINNER | INTERMEDIATE | ADVANCED",
  "learningObjectives": ["Objective 1", "Objective 2"],
  "authorId": 1,
  "topics": [
    {
      "title": "Topic Title",
      "description": "Topic description",
      "orderIndex": 1,
      "subtopics": [
        {
          "title": "Subtopic Title",
          "content": "# Markdown Content...",
          "orderIndex": 1
        }
      ]
    }
  ]
}
```

### User Schema
```json
{
  "id": 1,
  "name": "User Name",
  "email": "user@example.com",
  "role": "student | teacher",
  "enrolledCourses": [1, 2],
  "authoredCourses": [],
  "progress": {
    "1": 0.6,
    "2": 0.3
  }
}
```

## 🚀 Deployment

### Vercel
The project includes `vercel.json` for easy deployment:
```bash
npm i -g vercel
vercel
```

### Manual Deployment
```bash
npm run build
# Deploy contents of 'dist' folder to any static hosting
```

## 🔧 Configuration

### Adding New Courses
1. Edit `src/data/courses.json`
2. Follow the existing course schema
3. Add topics and subtopics with markdown content

### Adding New Users
1. Edit `src/data/users.json`
2. Include user details and role
3. Reference course IDs for enrollment/authorship
