import { generatePath } from 'react-router-dom';
import { AppRoutes } from '@/shared/routing';

export type GetSprintsProps = { projectId: string };
export type GetSprintDetailsProps = { sprintId: string; projectId: string };
export type GetUserVacationsProps = { userId: string };
export type GetRoleTrackerRulesProps = { roleId: string };

export const useAppRouteBuilder = () => {
  return {
    getSprintsRoute: (props: GetSprintsProps): string => {
      return generatePath(AppRoutes.SPRINTS, props);
    },
    getSprintDetailsRoute: (props: GetSprintDetailsProps): string => {
      return generatePath(AppRoutes.SPRINT_DETAILS, props);
    },
    getUserVacationsRoute: (props: GetUserVacationsProps): string => {
      return generatePath(AppRoutes.USER_VACATIONS, props);
    },
    getRolesTrackerRulesRoute: (props: GetRoleTrackerRulesProps): string => {
      return generatePath(AppRoutes.ROLE_TRACKER_RULES, props);
    },
  };
};
