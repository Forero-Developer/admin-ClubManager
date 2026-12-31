import { createBrowserRouter } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import { authRoutes } from './authRoutes';
import { dashboardRoutes } from './dashboardRoutes';
import { clubsRoutes } from './clubsRoutes';
import { organizersRoutes } from './organizersRoutes';
import { playersRoutes } from './playersRoutes';
import { athletesRoutes } from './athletesRoutes';
import { subscriptionsRoutes } from './subscriptionsRoutes';
import { plansRoutes } from './plansRoutes';
import { releaseNotesRoutes } from './releaseNotesRoutes';
import { messagesRoutes } from './messagesRoutes';
import { supportRoutes } from './supportRoutes';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppShell />,
    children: [
      ...dashboardRoutes,
      ...clubsRoutes,
      ...organizersRoutes,
      ...playersRoutes,
      ...athletesRoutes,
      ...subscriptionsRoutes,
      ...plansRoutes,
      ...releaseNotesRoutes,
      ...messagesRoutes,
      ...supportRoutes,
    ],
  },
  ...authRoutes,
]);
