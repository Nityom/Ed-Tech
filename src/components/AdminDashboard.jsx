import React from 'react';
import { Users } from 'lucide-react';

const AdminDashboard = ({ users, courses }) => {
  // Helper to get course name by ID
  const getCourseName = (cid) => {
    const course = courses.find(c => c.id === cid);
    return course ? course.title : cid;
  };

  if (!users || users.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-gray-400">
        <Users size={48} className="mb-4 opacity-50" />
        <p>No user data available.</p>
      </div>
    );
  }

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">User Administration</h1>
        <p className="text-gray-500">Overview of registered students and instructors.</p>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 text-gray-600 border-b border-gray-200 font-medium">
              <tr>
                <th className="px-6 py-4">Name</th>
                <th className="px-6 py-4">Role</th>
                <th className="px-6 py-4">Enrolled/Authored</th>
                <th className="px-6 py-4">Progress Overview</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {users.map(user => (
                <tr key={user.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold text-xs">
                        {user.name.charAt(0)}
                      </div>
                      <div>
                        <div className="font-medium text-gray-900">{user.name}</div>
                        <div className="text-gray-400 text-xs">{user.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${user.role === 'teacher' ? 'bg-purple-100 text-purple-800' : 'bg-blue-100 text-blue-800'}`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    {user.role === 'student' ? (
                      <div className="flex flex-wrap gap-1">
                        {user.enrolledCourses.length > 0 ? user.enrolledCourses.map(cid => (
                          <span key={cid} className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs" title={cid}>{getCourseName(cid)}</span>
                        )) : <span className="text-gray-400 italic">None</span>}
                      </div>
                    ) : (
                       <span className="text-gray-500">{user.authoredCourses.length} Courses Authored</span>
                    )}
                  </td>
                  <td className="px-6 py-4">
                     {user.role === 'student' && user.progress && Object.keys(user.progress).length > 0 ? (
                       <div className="space-y-1">
                         {Object.entries(user.progress).map(([cid, prog]) => (
                           <div key={cid} className="flex items-center gap-2 text-xs">
                             <span className="w-32 text-gray-500 truncate" title={getCourseName(cid)}>{getCourseName(cid)}:</span>
                             <div className="flex-1 h-1.5 bg-gray-100 rounded-full w-24">
                               <div className="h-1.5 bg-green-500 rounded-full" style={{ width: `${prog * 100}%` }}></div>
                             </div>
                             <span className="text-gray-600 w-8 text-right">{Math.round(prog * 100)}%</span>
                           </div>
                         ))}
                       </div>
                     ) : <span className="text-gray-400">-</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
