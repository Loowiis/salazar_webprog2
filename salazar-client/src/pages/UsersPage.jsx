function UsersPage() {
  const users = [
    { id: 1, name: "Shai Gilgeous-Alexander", email: "aura@example.com", role: "Admin", status: "Active" },
    { id: 2, name: "Stephen Curry", email: "chefcurry@example.com", role: "Editor", status: "Active" },
    { id: 3, name: "LeBron James", email: "kingjames@example.com", role: "Viewer", status: "Inactive" },
    { id: 4, name: "Allen Iverson", email: "theAnswer@example.com", role: "Editor", status: "Active" },
    { id: 5, name: "Kyrie Irving", email: "kyrie@example.com", role: "Viewer", status: "Active" },
  ];

  const getInitials = (name) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase();
  };

  const getGradient = (index) => {
    const gradients = [
      "bg-gray-800",
      "bg-gray-700",
      "bg-gray-600",
      "bg-gray-800",
      "bg-gray-700",
    ];
    return gradients[index % gradients.length];
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-4xl font-light text-gray-900 mb-2">Users</h1>
        <p className="text-gray-600">Manage your team members and their permissions.</p>
      </div>

      <div className="bg-stone-50 rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="p-6 border-b border-gray-200 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="relative">
              <input
                type="text"
                placeholder="Search users..."
                className="pl-10 pr-4 py-2 w-64 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all"
              />
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">🔍</span>
            </div>
          </div>
          <button className="bg-gray-900 text-white px-6 py-2 rounded-xl font-medium hover:bg-gray-800 transition-all duration-200">
            + Add User
          </button>
        </div>

        <table className="w-full">
          <thead className="bg-stone-100">
            <tr>
              <th className="text-left px-6 py-4 text-sm font-semibold text-gray-700">User</th>
              <th className="text-left px-6 py-4 text-sm font-semibold text-gray-700">Role</th>
              <th className="text-left px-6 py-4 text-sm font-semibold text-gray-700">Status</th>
              <th className="text-right px-6 py-4 text-sm font-semibold text-gray-700">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user, index) => (
              <tr key={user.id} className="border-t border-gray-200 hover:bg-gray-200 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-full ${getGradient(index)} flex items-center justify-center text-white text-sm font-medium`}>
                      {getInitials(user.name)}
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{user.name}</p>
                      <p className="text-sm text-gray-600">{user.email}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="px-3 py-1 rounded-full text-sm font-medium bg-stone-200 text-gray-800">
                    {user.role}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-medium ${
                      user.status === "Active"
                        ? "bg-gray-900 text-white"
                        : "bg-gray-300 text-gray-700"
                    }`}
                  >
                    {user.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <button className="text-gray-400 hover:text-gray-900 transition-colors p-2 hover:bg-gray-300 rounded-lg">
                    ⋮
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="p-6 border-t border-gray-200 flex items-center justify-between">
          <p className="text-sm text-gray-600">Showing 1-5 of 5 users</p>
          <div className="flex gap-2">
            <button className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-200 transition-colors">
              Previous
            </button>
            <button className="px-4 py-2 rounded-lg bg-gray-900 text-white hover:bg-gray-800 transition-all">
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default UsersPage;