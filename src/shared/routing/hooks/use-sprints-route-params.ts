import { useParams } from 'react-router-dom';

type Params = {
  projectId: string;
};

export const useSprintsRouteParams = () => {
  const { projectId } = useParams<Params>();

  if (!projectId) {
    throw new Error('projectId is required in route');
  }

  return { projectId: Number(projectId) };
};
