import { useParams } from 'react-router-dom';

type Params = {
  userId: string;
};

export const useUserVacationsRouteParams = () => {
  const { userId } = useParams<Params>();

  if (!userId) {
    throw new Error('userId is required in route');
  }

  return { userId: Number(userId) };
};
