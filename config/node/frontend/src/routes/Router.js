import { Suspense } from 'react';
import { createBrowserRouter } from 'react-router-dom';
import { Home, About, ListOfItems, Map, NewUser, Services, Weather } from './LazyImports';

const withSuspense = (Component) => (
  <Suspense fallback={<div>Ładowanie...</div>}>
    <Component />
  </Suspense>
);

const routes = createBrowserRouter([
  {
    path: '/',
    element: withSuspense(Home),
  },
  {
    path: '/about',
    element: withSuspense(About),
  },
  {
    path: '/listofitems',
    element: withSuspense(ListOfItems),
  },
  {
    path: '/map',
    element: withSuspense(Map),
  },
  {
    path: '/newuser',
    element: withSuspense(NewUser),
  },
  {
    path: '/services',
    element: withSuspense(Services),
  },
  {
        path: '/weather',
        element: <Weather/>
    },
  {
    path: '*',
    element: <div>404 - strona nie istnieje</div>,
  },
]);

export default routes;