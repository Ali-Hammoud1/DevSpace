import { createBrowserRouter } from 'react-router'
import ArticlePage from "@/pages/ArticlePage";
import AuthorPage from "@/pages/AuthorPage";
import DashboardPage from "@/pages/DashboardPage";
import EditArticlePage from "@/pages/EditArticlePage";
import ExplorePage from "@/pages/ExplorePage";
import ForgotPasswordPage from "@/pages/ForgotPasswordPage";
import HomePage from "@/pages/HomePage";
import LoginPage from "@/pages/LoginPage";
import NotFoundPage from "@/pages/NotFoundPage";
import RegisterPage from "@/pages/RegisterPage";
import ResetPasswordPage from "@/pages/ResetPasswordPage";
import SettingsPage from "@/pages/SettingsPage";
import TagPage from "@/pages/TagPage";
import WritePage from "@/pages/WritePage";





export const router = createBrowserRouter([
  { path: '/', element: <HomePage /> },
  { path: '/explore', element: <ExplorePage /> },
  { path: '/articles/:slug', element: <ArticlePage /> },
  { path: '/write', element: <WritePage /> },
  { path: '/write/:postId', element: <EditArticlePage /> },
  { path: '/tags/:tagSlug', element: <TagPage /> },
  { path: '/u/:username', element: <AuthorPage /> },
  { path: '/dashboard', element: <DashboardPage /> },
  { path: '/settings', element: <SettingsPage /> },
  { path: '/login', element: <LoginPage /> },
  { path: '/register', element: <RegisterPage /> },
  { path: '/forgot-password', element: <ForgotPasswordPage /> },
  { path: '/reset-password', element: <ResetPasswordPage /> },
  { path: '*', element: <NotFoundPage /> },
])