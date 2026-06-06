import { useEffect, useMemo, useState } from 'react';
import PieChart from '../../components/PieChart';
import BarChart from '../../components/BarChart';
import { loadUsers } from '../../lib/auth';

const roleColors = {
  admin: '#2563eb',
  editor: '#10b981',
  viewer: '#f59e0b',
};

const monthLabels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function DashboardPage() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    loadUsers()
      .then(setUsers)
      .catch(() => setUsers([]));
  }, []);

  const roleData = useMemo(() => {
    const totals = users.reduce((nextTotals, user) => {
      const role = user.role || 'viewer';
      return { ...nextTotals, [role]: (nextTotals[role] || 0) + 1 };
    }, {});

    const data = Object.entries(roleColors).map(([role, color]) => ({
      label: role.charAt(0).toUpperCase() + role.slice(1),
      value: totals[role] || 0,
      color,
    }));

    return data.some((item) => item.value) ? data : [{ label: 'No users', value: 1, color: '#d1d5db' }];
  }, [users]);

  const monthlySignups = useMemo(() => {
    const currentYear = new Date().getFullYear();
    const totals = users.reduce((nextTotals, user) => {
      const createdAt = new Date(user.createdAt);
      if (Number.isNaN(createdAt.getTime()) || createdAt.getFullYear() !== currentYear) {
        return nextTotals;
      }

      const month = createdAt.getMonth();
      nextTotals[month] += 1;
      return nextTotals;
    }, Array(12).fill(0));

    const currentMonth = new Date().getMonth();
    const startMonth = Math.max(0, currentMonth - 4);

    return totals
      .map((value, index) => ({ label: monthLabels[index], value, color: '#2563eb' }))
      .slice(startMonth, currentMonth + 1);
  }, [users]);

  const recentUsers = useMemo(
    () =>
      [...users]
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .slice(0, 3),
    [users]
  );

  return (
    <div className="p-8">
      <div className="mb-10">
        <h1 className="text-4xl font-bold text-gray-900 mb-3">Dashboard</h1>
        <p className="text-gray-600 text-lg">Welcome back! Here's your system overview.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200 hover:shadow-lg transition-all">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">User Distribution</h3>
          <PieChart
            data={roleData}
            size={200}
          />
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200 hover:shadow-lg transition-all">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Monthly Signups</h3>
          <BarChart
            width={420}
            height={180}
            data={monthlySignups}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200 hover:shadow-lg transition-all">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Recent Activity</h2>
          <div className="space-y-4">
            {recentUsers.length ? (
              recentUsers.map((user) => (
                <div key={user.id} className="flex items-center gap-4 p-4 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors">
                  <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                    {`${user.firstName?.[0] || ''}${user.lastName?.[0] || ''}` || 'U'}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-gray-900 font-semibold text-sm">{user.firstName} {user.lastName}</p>
                    <p className="text-gray-600 text-xs">{user.role} account in MongoDB</p>
                  </div>
                  <span className="text-gray-500 text-xs whitespace-nowrap">
                    {new Date(user.createdAt).toLocaleDateString()}
                  </span>
                </div>
              ))
            ) : (
              <p className="text-sm text-gray-600">No user activity yet.</p>
            )}
          </div>
        </div>

        <div className="bg-gray-900 rounded-2xl p-6 shadow-sm text-white hover:shadow-lg transition-all">
          <h2 className="text-xl font-bold mb-6">Quick Actions</h2>
          <div className="grid grid-cols-2 gap-4">
            <button className="bg-gray-800 rounded-xl p-5 hover:bg-gray-700 transition-all transform hover:scale-105 text-left group">
              <span className="text-3xl mb-2 block group-hover:scale-110 transition-transform"></span>
              <span className="font-semibold text-sm">New Report</span>
            </button>
            <button className="bg-gray-800 rounded-xl p-5 hover:bg-gray-700 transition-all transform hover:scale-105 text-left group">
              <span className="text-3xl mb-2 block group-hover:scale-110 transition-transform"></span>
              <span className="font-semibold text-sm">Add User</span>
            </button>
            <button className="bg-gray-800 rounded-xl p-5 hover:bg-gray-700 transition-all transform hover:scale-105 text-left group">
              <span className="text-3xl mb-2 block group-hover:scale-110 transition-transform"></span>
              <span className="font-semibold text-sm">Settings</span>
            </button>
            <button className="bg-gray-800 rounded-xl p-5 hover:bg-gray-700 transition-all transform hover:scale-105 text-left group">
              <span className="text-3xl mb-2 block group-hover:scale-110 transition-transform"></span>
              <span className="font-semibold text-sm">Analytics</span>
            </button>
          </div>
        </div>
      </div>

      
    </div>
  );
}
export default DashboardPage;
