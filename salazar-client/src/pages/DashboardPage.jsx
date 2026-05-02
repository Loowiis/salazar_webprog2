function DashboardPage() {
  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-4xl font-light text-gray-900 mb-2">Dashboard</h1>
        <p className="text-gray-600">Welcome back, here's what's happening today.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-stone-50 rounded-2xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <span className="text-3xl">👥</span>
            <span className="text-xs text-gray-700 bg-gray-200 px-2 py-1 rounded-full">+12%</span>
          </div>
          <h3 className="text-2xl font-semibold text-gray-900">2,543</h3>
          <p className="text-gray-600 text-sm">Total Users</p>
        </div>

        <div className="bg-stone-50 rounded-2xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <span className="text-3xl">📊</span>
            <span className="text-xs text-gray-700 bg-gray-200 px-2 py-1 rounded-full">+8%</span>
          </div>
          <h3 className="text-2xl font-semibold text-gray-900">1,234</h3>
          <p className="text-gray-600 text-sm">Reports</p>
        </div>

        <div className="bg-stone-50 rounded-2xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <span className="text-3xl">💰</span>
            <span className="text-xs text-gray-700 bg-gray-200 px-2 py-1 rounded-full">+24%</span>
          </div>
          <h3 className="text-2xl font-semibold text-gray-900">$45.2K</h3>
          <p className="text-gray-600 text-sm">Revenue</p>
        </div>

        <div className="bg-stone-50 rounded-2xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <span className="text-3xl">⚡</span>
            <span className="text-xs text-gray-700 bg-gray-200 px-2 py-1 rounded-full">+5%</span>
          </div>
          <h3 className="text-2xl font-semibold text-gray-900">89%</h3>
          <p className="text-gray-600 text-sm">Performance</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-stone-50 rounded-2xl p-6 shadow-sm border border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Recent Activity</h2>
          <div className="space-y-4">
            <div className="flex items-center gap-4 p-3 rounded-xl hover:bg-gray-200 transition-colors">
              <div className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-white text-sm font-medium">SGA</div>
              <div className="flex-1">
                <p className="text-gray-900 font-medium">Shai Gilgeous-Alexander</p>
                <p className="text-gray-600 text-sm">Created a new report</p>
              </div>
              <span className="text-gray-500 text-sm">2m ago</span>
            </div>
            <div className="flex items-center gap-4 p-3 rounded-xl hover:bg-gray-200 transition-colors">
              <div className="w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center text-white text-sm font-medium">SC</div>
              <div className="flex-1">
                <p className="text-gray-900 font-medium">Stephen Curry</p>
                <p className="text-gray-600 text-sm">Updated user profile</p>
              </div>
              <span className="text-gray-500 text-sm">15m ago</span>
            </div>
            <div className="flex items-center gap-4 p-3 rounded-xl hover:bg-gray-200 transition-colors">
              <div className="w-10 h-10 rounded-full bg-gray-600 flex items-center justify-center text-white text-sm font-medium">LJ</div>
              <div className="flex-1">
                <p className="text-gray-900 font-medium">LeBron James</p>
                <p className="text-gray-600 text-sm">Completed a task</p>
              </div>
              <span className="text-gray-500 text-sm">1h ago</span>
            </div>
          </div>
        </div>

        <div className="bg-gray-900 rounded-2xl p-6 shadow-sm text-white">
          <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 gap-4">
            <button className="bg-gray-800 rounded-xl p-4 hover:bg-gray-700 transition-colors text-left">
              <span className="text-2xl mb-2 block">📝</span>
              <span className="font-medium">New Report</span>
            </button>
            <button className="bg-gray-800 rounded-xl p-4 hover:bg-gray-700 transition-colors text-left">
              <span className="text-2xl mb-2 block">👤</span>
              <span className="font-medium">Add User</span>
            </button>
            <button className="bg-gray-800 rounded-xl p-4 hover:bg-gray-700 transition-colors text-left">
              <span className="text-2xl mb-2 block">⚙️</span>
              <span className="font-medium">Settings</span>
            </button>
            <button className="bg-gray-800 rounded-xl p-4 hover:bg-gray-700 transition-colors text-left">
              <span className="text-2xl mb-2 block">📈</span>
              <span className="font-medium">Analytics</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
export default DashboardPage;