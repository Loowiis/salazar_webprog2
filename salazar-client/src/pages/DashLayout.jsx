import { Outlet, Link, useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { clearAuthUser, getCurrentUser } from '../lib/auth';

function DashLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const [currentUser, setCurrentUser] = useState(getCurrentUser());

  useEffect(() => {
    if (!currentUser) {
      navigate('/auth/signin');
    }
  }, [currentUser, navigate]);

  const handleLogout = () => {
    clearAuthUser();
    setCurrentUser(null);
    navigate('/auth/signin');
  };

  const navItems = [
    { path: "/dashboard", label: "Dashboard", icon: "📊", roles: ["admin", "editor", "viewer"] },
    { path: "/dashboard/articles", label: "Articles", icon: "📝", roles: ["admin", "editor"] },
    { path: "/dashboard/reports", label: "Reports", icon: "📈", roles: ["admin", "editor"] },
    { path: "/dashboard/users", label: "Users", icon: "👥", roles: ["admin"] },
  ];

  const visibleItems = navItems.filter((item) =>
    item.roles.includes(currentUser?.role ?? 'viewer')
  );

  return (
    <div className="flex min-h-screen bg-stone-50">
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col">
        <div className="p-6 border-b border-gray-200">
          <h1 className="text-2xl font-bold text-gray-900">
            Salazar
          </h1>
        </div>

        <nav className="flex-1 p-4">
          <ul className="space-y-2">
            {visibleItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                      isActive
                        ? "bg-gray-900 text-white shadow-md"
                        : "text-gray-600 hover:bg-gray-200 hover:text-gray-900"
                    }`}
                  >
                    <span className="text-xl">{item.icon}</span>
                    <span className="font-medium">{item.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="p-4 border-t border-gray-200 space-y-3">
          <div className="flex items-center gap-3 p-3 rounded-xl bg-stone-100">
            <div className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-white font-medium">
              {currentUser?.firstName?.charAt(0) ?? 'U'}
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-900">
                {currentUser ? `${currentUser.firstName} ${currentUser.lastName}` : 'Guest User'}
              </p>
              <p className="text-xs text-gray-600">
                {currentUser?.role ? currentUser.role.charAt(0).toUpperCase() + currentUser.role.slice(1) : 'Guest'}
              </p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-red-50 text-red-700 hover:bg-red-100 transition-all duration-200 font-medium text-sm"
          >
            <span className="text-lg">🚪</span>
            <span>Logout</span>
          </button>
        </div>
      </aside>

      <main className="flex-1 overflow-auto">
        <Outlet />
      </main>
    </div>
  );
}

export default DashLayout;