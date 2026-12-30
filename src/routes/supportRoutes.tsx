import type { RouteObject } from 'react-router-dom';
import { SupportPage } from '../pages/support/SupportPage';

export const supportRoutes: RouteObject[] = [
  {
    path: 'support',
    element: <SupportPage />,
  },
];
