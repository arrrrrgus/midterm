import { createBrowserRouter } from 'react-router';
import NotePage from '../pages/NotePage';
import HomePage from '../pages/HomePage';

export const router = createBrowserRouter([
  {
    index: true,
    element: <HomePage />,
  },
  { path: '/note/:userId', element: <NotePage /> },
]);
