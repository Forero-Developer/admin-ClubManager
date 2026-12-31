import type { RouteObject } from 'react-router-dom';
import { MessagesPage } from '../pages/messages/MessagesPage';

export const messagesRoutes: RouteObject[] = [
  {
    path: 'messages',
    element: <MessagesPage />,
  },
];
