import qs from 'qs';

export const getQueryString = (
  query?: Record<string, unknown> | undefined,
): string => {
  return qs.stringify(query, {
    skipNulls: true,
    arrayFormat: 'repeat',
    addQueryPrefix: false,
  });
};
