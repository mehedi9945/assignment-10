import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';
import { useAuth } from './context/AuthContext';

// Pages
import Home from './pages/Home';
import AllClasses from './pages/AllClasses';
import ClassDetails from './pages/ClassDetails';
import Payment from './pages/Payment';
import CommunityForum from './pages/CommunityForum';
import ForumPostDetails from './pages/ForumPostDetails';
import Login from './pages/Login';
import Register from './pages/Register';
import NotFound from './pages/NotFound';

// Dashboard Components
import DashboardLayout from './pages/dashboard/DashboardLayout';
import UserOverview from './pages/dashboard/UserOverview';
import UserBookedClasses from './pages/dashboard/UserBookedClasses';
import UserApplyTrainer from './pages/dashboard/UserApplyTrainer';
import UserFavoriteClasses from './pages/dashboard/UserFavoriteClasses';

import TrainerOverview from './pages/dashboard/TrainerOverview';
import TrainerAddClass from './pages/dashboard/TrainerAddClass';
import TrainerMyClasses from './pages/dashboard/TrainerMyClasses';
import TrainerAddForumPost from './pages/dashboard/TrainerAddForumPost';
import TrainerMyForumPosts from './pages/dashboard/TrainerMyForumPosts';

import AdminOverview from './pages/dashboard/AdminOverview';
import AdminManageUsers from './pages/dashboard/AdminManageUsers';
import AdminAppliedTrainers from './pages/dashboard/AdminAppliedTrainers';
import AdminManageTrainers from './pages/dashboard/AdminManageTrainers';
import AdminManageClasses from './pages/dashboard/AdminManageClasses';
import AdminTransactions from './pages/dashboard/AdminTransactions';
import AdminForumPostManage from './pages/dashboard/AdminForumPostManage';

// Role Dispatcher Component for Root Dashboard
const DynamicDashboardOverview = () => {
  const { user } = useAuth();
  if (user?.role === 'Admin') return <AdminOverview />;
  if (user?.role === 'Trainer') return <TrainerOverview />;
  return <UserOverview />;
};

function App() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-300">
      <Navbar />
      <div className="flex-1">
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/classes" element={<AllClasses />} />
          <Route path="/forum" element={<CommunityForum />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Authenticated Private Routes */}
          <Route
            path="/classes/:id"
            element={
              <ProtectedRoute>
                <ClassDetails />
              </ProtectedRoute>
            }
          />
          <Route
            path="/payment/:classId"
            element={
              <ProtectedRoute>
                <Payment />
              </ProtectedRoute>
            }
          />
          <Route
            path="/forum/:id"
            element={
              <ProtectedRoute>
                <ForumPostDetails />
              </ProtectedRoute>
            }
          />

          {/* Dashboard Nested Routes */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <DashboardLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<DynamicDashboardOverview />} />
            
            {/* User Sub-routes */}
            <Route path="booked" element={<UserBookedClasses />} />
            <Route path="apply-trainer" element={<UserApplyTrainer />} />
            <Route path="favorites" element={<UserFavoriteClasses />} />

            {/* Trainer Sub-routes */}
            <Route
              path="add-class"
              element={
                <ProtectedRoute allowedRoles={['Trainer', 'Admin']}>
                  <TrainerAddClass />
                </ProtectedRoute>
              }
            />
            <Route
              path="my-classes"
              element={
                <ProtectedRoute allowedRoles={['Trainer', 'Admin']}>
                  <TrainerMyClasses />
                </ProtectedRoute>
              }
            />
            <Route
              path="add-post"
              element={
                <ProtectedRoute allowedRoles={['Trainer', 'Admin']}>
                  <TrainerAddForumPost />
                </ProtectedRoute>
              }
            />
            <Route
              path="my-posts"
              element={
                <ProtectedRoute allowedRoles={['Trainer', 'Admin']}>
                  <TrainerMyForumPosts />
                </ProtectedRoute>
              }
            />

            {/* Admin Sub-routes */}
            <Route
              path="manage-users"
              element={
                <ProtectedRoute allowedRoles={['Admin']}>
                  <AdminManageUsers />
                </ProtectedRoute>
              }
            />
            <Route
              path="applied-trainers"
              element={
                <ProtectedRoute allowedRoles={['Admin']}>
                  <AdminAppliedTrainers />
                </ProtectedRoute>
              }
            />
            <Route
              path="manage-trainers"
              element={
                <ProtectedRoute allowedRoles={['Admin']}>
                  <AdminManageTrainers />
                </ProtectedRoute>
              }
            />
            <Route
              path="manage-classes"
              element={
                <ProtectedRoute allowedRoles={['Admin']}>
                  <AdminManageClasses />
                </ProtectedRoute>
              }
            />
            <Route
              path="transactions"
              element={
                <ProtectedRoute allowedRoles={['Admin']}>
                  <AdminTransactions />
                </ProtectedRoute>
              }
            />
            <Route
              path="forum-moderate"
              element={
                <ProtectedRoute allowedRoles={['Admin']}>
                  <AdminForumPostManage />
                </ProtectedRoute>
              }
            />
          </Route>

          {/* 404 Route */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
      <Footer />
    </div>
  );
}

export default App;
