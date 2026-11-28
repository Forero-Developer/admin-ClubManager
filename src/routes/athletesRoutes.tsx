import type { RouteObject } from 'react-router-dom';
import { AthletesPage } from '../pages/athletes/AthletesPage';
import { AthleteDetailPage } from '../pages/athletes/AthleteDetailPage';

export const athletesRoutes: RouteObject[] = [
  { path: 'athletes', element: <AthletesPage /> },
  { path: 'athletes/:id', element: <AthleteDetailPage /> },
];
