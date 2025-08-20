import { createBrowserRouter } from 'react-router';
import type { RouteObject } from 'react-router';
import { RootLayout } from '../layouts/RootLayout';
import { ProtectedRoute } from '../../feaures/auth/components/ProtectedRoute/ProtectedRoute';

import { HomePage } from '../../pages/HomePage/HomePage';
import { ProductsPage } from '../../pages/ProductsPage/ProductsPage';
import { ProductDetailPage } from '../../pages/ProductDetailPage/ProductDetailPage';
import { CartPage } from '../../pages/CartPage/CartPage';
import { LoginPage } from '../../pages/LoginPage/LoginPage';
import { CategoriesPage } from '../../pages/CategoriesPage/CategoriesPage';
import { NotFoundPage } from '../../pages/NotFoundPage/NotFoundPage';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: RootLayout,
    children: [
      {
        index: true,
        Component: HomePage,
      },
      {
        path: 'products',
        Component: ProductsPage,
      },
      {
        path: 'products/:id',
        Component: ProductDetailPage,
      },
      {
        path: 'categories',
        Component: CategoriesPage,
      },
      {
        path: 'cart',
        element: (
          <ProtectedRoute>
            <CartPage />
          </ProtectedRoute>
        ),
      },
      {
        path: 'login',
        element: (
          <ProtectedRoute requireAuth={false} redirectTo="/">
            <LoginPage />
          </ProtectedRoute>
        ),
      },
      {
        path: '*',
        Component: NotFoundPage,
      },
    ],
  },
] satisfies RouteObject[]);