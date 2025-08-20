import { RouterProvider } from 'react-router';
import { Provider } from 'react-redux';
import { store } from './app/store';
import { router } from './app/router';

export const App: React.FC = () => {
  return (
    <Provider store={store}>
      <RouterProvider router={router} />
      <h1 className='bg-'>Prueba</h1>
    </Provider>
  );
};