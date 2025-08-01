import useSWR, { mutate } from 'swr';
import { useMemo } from 'react';

interface MenuState {
  isDashboardDrawerOpened: boolean;
}

interface MenuMasterData {
  menuMaster: MenuState | undefined;
  menuMasterLoading: boolean;
}

const initialState: MenuState = {
  isDashboardDrawerOpened: false
};

const endpoints = {
  key: 'api/menu',
  master: 'master',
  dashboard: '/dashboard' // server URL
};

export function useGetMenuMaster(): MenuMasterData {
  const { data, isLoading } = useSWR(endpoints.key + endpoints.master, () => initialState, {
    revalidateIfStale: false,
    revalidateOnFocus: false,
    revalidateOnReconnect: false
  });

  const memoizedValue = useMemo(
    () => ({
      menuMaster: data,
      menuMasterLoading: isLoading
    }),
    [data, isLoading]
  );

  return memoizedValue;
}

export function handlerDrawerOpen(isDashboardDrawerOpened: boolean): void {
  // to update local state based on key

  mutate(
    endpoints.key + endpoints.master,
    (currentMenuMaster?: MenuState) => {
      return { ...currentMenuMaster, isDashboardDrawerOpened };
    },
    false
  );
}
