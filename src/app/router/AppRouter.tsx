import { lazy, Suspense } from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { AppRoutes } from '@/shared/routing';
import { BaseBackdrop } from '@/shared/ui/backdrop';

const HomePage = lazy(() => import('@/pages/home/home-page/ui'));
const RolesPage = lazy(() => import('@/pages/roles/roles-page/ui'));
const UsersPage = lazy(() => import('@/pages/users/users-page/ui'));
const SprintsPage = lazy(() => import('@/pages/sprints/sprints-page/ui'));
const ProjectsPage = lazy(() => import('@/pages/projects/projects-page/ui'));
const UserVacationsPage = lazy(
  () => import('@/pages/users/user-vacations-page/ui'),
);
const SprintDetailsPage = lazy(
  () => import('@/pages/sprints/sprint-details-page/ui'),
);
const RoleTrackerRulesPage = lazy(
  () => import('@/pages/roles/role-tracker-rules-page/ui'),
);

const router = createBrowserRouter([
  { path: AppRoutes.HOME, element: <HomePage /> },
  { path: AppRoutes.ROLES, element: <RolesPage /> },
  { path: AppRoutes.USERS, element: <UsersPage /> },
  { path: AppRoutes.SPRINTS, element: <SprintsPage /> },
  { path: AppRoutes.PROJECTS, element: <ProjectsPage /> },
  { path: AppRoutes.USER_VACATIONS, element: <UserVacationsPage /> },
  { path: AppRoutes.SPRINT_DETAILS, element: <SprintDetailsPage /> },
  { path: AppRoutes.ROLE_TRACKER_RULES, element: <RoleTrackerRulesPage /> },
]);

export const AppRouter = () => (
  <Suspense fallback={<BaseBackdrop />}>
    <RouterProvider router={router} />
  </Suspense>
);
