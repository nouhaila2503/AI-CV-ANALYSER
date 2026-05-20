import { useQuery } from '@tanstack/react-query';
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Users, TrendingUp, Loader2, Download } from 'lucide-react';
import { getAllUsers, getStats } from '../services/api';

function AdminDashboard({ onBack }) {
  const { data: users, isLoading: usersLoading } = useQuery({
    queryKey: ['users'],
    queryFn: getAllUsers,
  });

  const { data: stats, isLoading: statsLoading } = useQuery({
    queryKey: ['stats'],
    queryFn: getStats,
  });

  const COLORS = ['#021659', '#1ed760', '#fba171', '#d73b5c', '#9333ea'];

  if (usersLoading || statsLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="w-12 h-12 animate-spin text-primary" />
      </div>
    );
  }

  const fieldData = Object.entries(stats?.field_distribution || {}).map(([name, value]) => ({
    name,
    value,
  }));

  const levelData = Object.entries(stats?.level_distribution || {}).map(([name, value]) => ({
    name,
    value,
  }));

  const downloadCSV = () => {
    const headers = ['ID', 'Name', 'Email', 'Score', 'Field', 'Level', 'Skills'];
    const rows = users.map(user => [
      user.id,
      user.name,
      user.email,
      user.resume_score,
      user.predicted_field,
      user.user_level,
      user.actual_skills,
    ]);

    const csv = [
      headers.join(','),
      ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
    ].join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'resume_data.csv';
    a.click();
  };

  return (
    <div className="w-full max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold text-primary">Admin Dashboard</h2>
        <button
          onClick={onBack}
          className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-blue-900 transition-colors"
        >
          Back to Upload
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Total Users</p>
              <p className="text-3xl font-bold text-primary">{stats?.total_users || 0}</p>
            </div>
            <Users className="w-12 h-12 text-primary opacity-20" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Fields Analyzed</p>
              <p className="text-3xl font-bold text-secondary">{fieldData.length}</p>
            </div>
            <TrendingUp className="w-12 h-12 text-secondary opacity-20" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Experience Levels</p>
              <p className="text-3xl font-bold text-warning">{levelData.length}</p>
            </div>
            <TrendingUp className="w-12 h-12 text-warning opacity-20" />
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Field Distribution */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-xl font-semibold mb-4">Predicted Field Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={fieldData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {fieldData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Level Distribution */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-xl font-semibold mb-4">User Experience Level</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={levelData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="value" fill="#021659" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* User Table */}
      <div className="bg-white rounded-lg shadow-lg p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-semibold">User Data</h3>
          <button
            onClick={downloadCSV}
            className="flex items-center gap-2 px-4 py-2 bg-secondary text-white rounded-lg hover:bg-green-700 transition-colors"
          >
            <Download className="w-4 h-4" />
            Download CSV
          </button>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b-2 border-gray-200">
                <th className="text-left py-3 px-4">Name</th>
                <th className="text-left py-3 px-4">Email</th>
                <th className="text-left py-3 px-4">Score</th>
                <th className="text-left py-3 px-4">Field</th>
                <th className="text-left py-3 px-4">Level</th>
                <th className="text-left py-3 px-4">Date</th>
              </tr>
            </thead>
            <tbody>
              {users?.map((user) => (
                <tr key={user.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4">{user.name}</td>
                  <td className="py-3 px-4">{user.email}</td>
                  <td className="py-3 px-4">
                    <span className="px-2 py-1 bg-blue-100 text-primary rounded-full text-sm">
                      {user.resume_score}
                    </span>
                  </td>
                  <td className="py-3 px-4">{user.predicted_field || 'N/A'}</td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-1 rounded-full text-sm ${
                      user.user_level === 'Experienced' ? 'bg-warning text-white' :
                      user.user_level === 'Intermediate' ? 'bg-secondary text-white' :
                      'bg-danger text-white'
                    }`}>
                      {user.user_level}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-600">{user.timestamp}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
