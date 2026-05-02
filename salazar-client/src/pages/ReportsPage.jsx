function ReportsPage() {
  const chartData = [
    { month: "Jan", revenue: 45000, users: 1200 },
    { month: "Feb", revenue: 52000, users: 1450 },
    { month: "Mar", revenue: 48000, users: 1380 },
    { month: "Apr", revenue: 61000, users: 1620 },
    { month: "May", revenue: 55000, users: 1510 },
    { month: "Jun", revenue: 67000, users: 1890 },
  ];

  const maxValue = Math.max(...chartData.map((d) => d.revenue));

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-4xl font-light text-gray-900 mb-2">Reports</h1>
        <p className="text-gray-600">Track your performance and analytics over time.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="bg-stone-50 rounded-2xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <span className="text-3xl">💰</span>
            <span className="text-xs text-gray-700 bg-gray-200 px-2 py-1 rounded-full">+18%</span>
          </div>
          <h3 className="text-2xl font-semibold text-gray-900">$328K</h3>
          <p className="text-gray-600 text-sm">Total Revenue</p>
        </div>

        <div className="bg-stone-50 rounded-2xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <span className="text-3xl">📈</span>
            <span className="text-xs text-gray-700 bg-gray-200 px-2 py-1 rounded-full">+12%</span>
          </div>
          <h3 className="text-2xl font-semibold text-gray-900">9,050</h3>
          <p className="text-gray-600 text-sm">Total Users</p>
        </div>

        <div className="bg-stone-50 rounded-2xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <span className="text-3xl">⚡</span>
            <span className="text-xs text-gray-700 bg-gray-200 px-2 py-1 rounded-full">+8%</span>
          </div>
          <h3 className="text-2xl font-semibold text-gray-900">94%</h3>
          <p className="text-gray-600 text-sm">Growth Rate</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-stone-50 rounded-2xl p-6 shadow-sm border border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Revenue Overview</h2>
          <div className="h-64 flex items-end gap-4">
            {chartData.map((data, index) => (
              <div key={data.month} className="flex-1 flex flex-col items-center gap-2">
                <div className="w-full bg-gray-900 rounded-t-lg transition-all hover:bg-gray-700" style={{ height: `${(data.revenue / maxValue) * 100}%` }} />
                <span className="text-sm text-gray-600">{data.month}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-stone-50 rounded-2xl p-6 shadow-sm border border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">User Growth</h2>
          <div className="space-y-4">
            {chartData.map((data, index) => {
              const maxUsers = Math.max(...chartData.map((d) => d.users));
              const percentage = (data.users / maxUsers) * 100;
              return (
                <div key={data.month} className="flex items-center gap-4">
                  <span className="w-12 text-sm text-gray-600">{data.month}</span>
                  <div className="flex-1 bg-gray-200 rounded-full h-3 overflow-hidden">
                    <div
                      className="h-full bg-gray-900 rounded-full transition-all"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                  <span className="w-16 text-sm font-medium text-gray-900 text-right">{data.users.toLocaleString()}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mt-6 bg-cream-50 rounded-2xl p-6 shadow-sm border border-gray-200">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">Recent Reports</h2>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 rounded-xl bg-stone-100 hover:bg-gray-200 transition-colors">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-gray-800 flex items-center justify-center text-white">
                📊
              </div>
              <div>
                <p className="font-medium text-gray-900">Monthly Revenue Report</p>
                <p className="text-sm text-gray-600">Generated on June 1, 2026</p>
              </div>
            </div>
            <button className="text-gray-900 hover:text-gray-700 font-medium text-sm">Download</button>
          </div>
          <div className="flex items-center justify-between p-4 rounded-xl bg-stone-100 hover:bg-gray-200 transition-colors">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-gray-700 flex items-center justify-center text-white">
                👥
              </div>
              <div>
                <p className="font-medium text-gray-900">User Analytics Report</p>
                <p className="text-sm text-gray-600">Generated on May 28, 2026</p>
              </div>
            </div>
            <button className="text-gray-900 hover:text-gray-700 font-medium text-sm">Download</button>
          </div>
          <div className="flex items-center justify-between p-4 rounded-xl bg-stone-100 hover:bg-gray-200 transition-colors">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-gray-600 flex items-center justify-center text-white">
                ⚡
              </div>
              <div>
                <p className="font-medium text-gray-900">Performance Report</p>
                <p className="text-sm text-gray-600">Generated on May 25, 2026</p>
              </div>
            </div>
            <button className="text-gray-900 hover:text-gray-700 font-medium text-sm">Download</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ReportsPage;