import { createBrowserRouter } from 'react-router';
import NotePage from '../pages/NotePage';
import HomePage from '../pages/HomePage';
import CreateNotePage from '../pages/CreateNotePage';
import RootLayout from '../components/RootLayout';
import EditPage from '../pages/EditPage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    Children: [],
  },
  { index: true, element: <HomePage /> },
  {
    path: '/note',
    element: <NotePage />,
  },
  { path: '/note/:userId', element: <NotePage /> },
  { path: '/note/create', element: <CreateNotePage /> },
  { path: '/note/edit', element: <EditPage /> },
]);
