import { use, useMemo } from 'react';

export function useApi(apiCall, dependencies = []) {
  const promise = useMemo(() => {
    return apiCall();
  }, dependencies);

  return use(promise);
}

export function useAsyncData(promiseFactory, deps = []) {
  const promise = useMemo(() => promiseFactory(), deps);
  return use(promise);
}