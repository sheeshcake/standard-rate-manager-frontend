import { lazy } from 'react';

// project imports
import Loadable from 'components/Loadable';
import DashboardLayout from 'layout/Dashboard';

// render- Dashboard
const DashboardDefault = Loadable(lazy(() => import('pages/dashboard/dashboard')));

// render- Rates
const StandardRate = Loadable(lazy(() => import('pages/rates/StandardRate')));
const RateDefinition = Loadable(lazy(() => import('pages/rates/RateDefinition')));



// ==============================|| MAIN ROUTING ||============================== //

const MainRoutes = {
  path: '/',
  element: <DashboardLayout />,
  children: [
    {
      path: '/',
      element: <DashboardDefault />
    },
    {
      path: 'dashboard',
      children: [
        {
          path: 'default',
          element: <DashboardDefault />
        }
      ]
    },
    {
      path: 'rates',
      children: [
        {
          path: 'standard-rate',
          element: <StandardRate />
        },
        {
          path: 'rate-definition',
          element: <RateDefinition />
        }
      ]
    }
  ]
};

export default MainRoutes;
