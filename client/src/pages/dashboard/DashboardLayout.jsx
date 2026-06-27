import React from 'react';
import { NavLink, Outlet, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  LayoutDashboard, Dumbbell, CalendarCheck, Heart, UserPlus,
  PlusCircle, FolderKanban, FileText, Users, Award, ShieldCheck,
  CreditCard, MessageSquare, ArrowLeft, LogOut
} from 'lucide-react';

const DashboardLayout = () => {
  const { user, logout } = useAuth();

  const getUserNav = () => [
    { name: 'Overview', path: '/dashboard', icon: LayoutDashboard, end: true },
    { name: 'Booked Classes', path: '/dashboard/booked', icon: CalendarCheck },
    { name: 'Favorite Classes', path: '/dashboard/favorites', icon: Heart },
    { name: 'Apply as Trainer', path: '/dashboard/apply-trainer', icon: UserPlus },
  ];

  const getTrainerNav = () => [
    { name: 'Overview', path: '/dashboard', icon: LayoutDashboard, end: true },
    { name: 'Add New Class', path: '/dashboard/add-class', icon: PlusCircle },
    { name: 'My Classes', path: '/dashboard/my-classes', icon: FolderKanban },
    { name: 'Add Forum Post', path: '/dashboard/add-post', icon: FileText },
    { name: 'My Forum Posts', path: '/dashboard/my-posts', icon: MessageSquare },
  ];

  const getAdminNav = () => [
    { name: 'Platform Overview', path: '/dashboard', icon: LayoutDashboard, end: true },
    { name: 'Manage Users', path: '/dashboard/manage-users', icon: Users },
    { name: 'Applied Trainers', path: '/dashboard/applied-trainers', icon: Award },
    { name: 'Manage Trainers', path: '/dashboard/manage-trainers', icon: ShieldCheck },
    { name: 'Manage Classes', path: '/dashboard/manage-classes', icon: FolderKanban },
    { name: 'Transactions History', path: '/dashboard/transactions', icon: CreditCard },
    { name: 'Add Forum Post', path: '/dashboard/add-post', icon: FileText },
    { name: 'Forum Moderation', path: '/dashboard/forum-moderate', icon: MessageSquare },
  ];

  const getNavLinks = () => {
    if (user?.role === 'Admin') return getAdminNav();
    if (user?.role === 'Trainer') return getTrainerNav();
    return getUserNav();
  };

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-950 flex flex-col md:flex-row font-sans">
      {/* Sidebar Navigation */}
      <aside className="w-full md:w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 shrink-0 flex flex-col justify-between">
        <div>
          <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-rose-600 to-rose-400 flex items-center justify-center text-white shadow-md shadow-rose-600/30">
                <Dumbbell className="w-5 h-5 transform -rotate-45" />
              </div>
              <span className="text-xl font-black text-slate-900 dark:text-white font-outfit tracking-wider">
                IRONPULSE
              </span>
            </Link>
          </div>

          {/* User Role Banner */}
          <div className="px-6 py-4 bg-slate-50 dark:bg-slate-800/40 border-b border-slate-100 dark:border-slate-800 flex items-center gap-3">
            <img src={user?.image} alt={user?.name} className="w-10 h-10 rounded-full object-cover ring-2 ring-rose-500/50" />
            <div className="overflow-hidden">
              <div className="text-xs font-bold text-slate-900 dark:text-white truncate">{user?.name}</div>
              <div className="text-[10px] uppercase font-bold text-rose-500 tracking-wider">{user?.role} Portal</div>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="p-4 space-y-1">
            {getNavLinks().map((link) => {
              const Icon = link.icon;
              return (
                <NavLink
                  key={link.path}
                  to={link.path}
                  end={link.end}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold transition-all ${
                      isActive
                        ? 'bg-rose-600 text-white shadow-md shadow-rose-600/30'
                        : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
                    }`
                  }
                >
                  <Icon className="w-4 h-4" />
                  <span>{link.name}</span>
                </NavLink>
              );
            })}
          </nav>
        </div>

        <div className="p-4 border-t border-slate-100 dark:border-slate-800 space-y-2">
          <Link
            to="/"
            className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Main Site</span>
          </Link>
        </div>
      </aside>

      {/* Main Outlet Content Area */}
      <main className="flex-1 p-6 sm:p-10 overflow-y-auto max-w-7xl mx-auto w-full">
        <Outlet />
      </main>
    </div>
  );
};

export default DashboardLayout;
