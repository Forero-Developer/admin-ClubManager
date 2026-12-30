import type { RouteObject } from 'react-router-dom';
import { ReleaseNoteEditorPage } from '../pages/release-notes/ReleaseNoteEditorPage';
import { ReleaseNotesPage } from '../pages/release-notes/ReleaseNotesPage';

export const releaseNotesRoutes: RouteObject[] = [
  { path: 'release-notes', element: <ReleaseNotesPage /> },
  { path: 'release-notes/new', element: <ReleaseNoteEditorPage /> },
  { path: 'release-notes/:id', element: <ReleaseNoteEditorPage /> },
];
