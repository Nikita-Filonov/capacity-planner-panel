import type {
  QueryKey,
  UseMutationOptions,
  UseQueryOptions,
} from '@tanstack/react-query';

export type WithId<ID> = { id: ID };
export type WithQuery<Query> = { query: Query };
export type WithRequest<Request> = { request: Request };

export type QueryOptions<TData> = Omit<
  UseQueryOptions<TData, unknown, TData, QueryKey>,
  'queryKey' | 'queryFn'
>;

export type MutationOptions<TData, TVariables> = Omit<
  UseMutationOptions<TData, unknown, TVariables, unknown>,
  'mutationFn'
>;
