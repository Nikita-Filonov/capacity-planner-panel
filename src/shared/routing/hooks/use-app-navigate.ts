import { useNavigate } from 'react-router-dom';
import { AppRoutes } from '@/shared/routing';
import {
  type GetRoleTrackerRulesProps,
  type GetSprintDetailsProps,
  type GetSprintsProps,
  type GetUserVacationsProps,
  useAppRouteBuilder,
} from './use-app-route-builder';

export const useAppNavigate = () => {
  const navigate = useNavigate();
  const {
    getSprintsRoute,
    getSprintDetailsRoute,
    getUserVacationsRoute,
    getRolesTrackerRulesRoute,
  } = useAppRouteBuilder();

  return {
    goHome: () => navigate(AppRoutes.HOME),
    goRoles: () => navigate(AppRoutes.ROLES),
    goUsers: () => navigate(AppRoutes.USERS),
    goProjects: () => navigate(AppRoutes.PROJECTS),
    goSprints: (props: GetSprintsProps) => {
      navigate(getSprintsRoute(props));
    },
    goSprintDetails: (props: GetSprintDetailsProps) => {
      navigate(getSprintDetailsRoute(props));
    },
    goUserVacations: (props: GetUserVacationsProps) => {
      navigate(getUserVacationsRoute(props));
    },
    goRoleTrackerRules: (props: GetRoleTrackerRulesProps) => {
      navigate(getRolesTrackerRulesRoute(props));
    },
  };
};
