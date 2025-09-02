import { useParams } from 'react-router-dom';

type Params = {
  roleId: string;
};

export const useRoleTrackerRulesRouteParams = () => {
  const { roleId } = useParams<Params>();

  if (!roleId) {
    throw new Error('roleId is required in route');
  }

  return { roleId: Number(roleId) };
};
