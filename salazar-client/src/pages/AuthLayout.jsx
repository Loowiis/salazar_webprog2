import { Navigate, Outlet } from 'react-router-dom';
import sgaImage from '../assets/sga.webp';
import { getCurrentUser } from '../lib/auth';

const AuthLayout = () => {
  const currentUser = getCurrentUser();
  if (currentUser) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <section className="relative min-h-screen text-zinc-900">
      <div className="absolute inset-0 overflow-hidden">
        <img
          src={sgaImage}
          alt="Authentication background"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      <div className="relative z-10 flex min-h-screen items-center justify-center px-6 py-10 sm:px-10 lg:px-16">
        <div className="w-full max-w-md rounded-[2rem] bg-white/90 p-8 shadow-2xl backdrop-blur-sm sm:p-10">
          <Outlet />
        </div>
      </div>
    </section>
  );
};

export default AuthLayout;