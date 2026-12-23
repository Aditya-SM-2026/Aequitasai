import { lazy, Suspense } from 'react';
import { createBrowserRouter } from 'react-router-dom';
import RootLayout from './root-layout';

const HomePage = lazy(() => import('@routes/home'));
const UtiliQPage = lazy(() => import('@routes/utiliq'));
const AlitaPage = lazy(() => import('@routes/alita'));
const BeaconPage = lazy(() => import('@routes/beacon'));
const LisaPage = lazy(() => import('@routes/lisa'));
const ProductPage = lazy(() => import('@routes/product'));
const PricingPage = lazy(() => import('@routes/pricing'));
const BlogPage = lazy(() => import('@routes/blog'));
const BlogSinglePage = lazy(() => import('@routes/blog-single'));
const ContactPage = lazy(() => import('@routes/contact'));
const LoginPage = lazy(() => import('@routes/login'));
const RegisterPage = lazy(() => import('@routes/register'));
const NotFoundPage = lazy(() => import('@routes/not-found'));

const LoadingFallback = () => (
  <div className="flex min-h-screen items-center justify-center bg-canvas text-muted">
    <div className="text-sm">Loading...</div>
  </div>
);

const SuspenseWrapper = ({ children }) => (
  <Suspense fallback={<LoadingFallback />}>
    {children}
  </Suspense>
);

const createRoute = (path, Component, name) => ({
  path,
  name,
  element: (
    <SuspenseWrapper>
      <Component />
    </SuspenseWrapper>
  ),
});

const routes = [
  createRoute('/', HomePage, 'home'),
  createRoute('/products/utiliq', UtiliQPage, 'utiliq'),
  createRoute('/products/alita', AlitaPage, 'alita'),
  createRoute('/products/beacon', BeaconPage, 'beacon'),
  createRoute('/products/lisa', LisaPage, 'lisa'),
  createRoute('/products/:slug', ProductPage, 'product-product-route'),
  createRoute('/product/:slug', ProductPage, 'product'),
  createRoute('/contact', ContactPage, 'contact'),
  createRoute('/pricing', PricingPage, 'pricing'),
  createRoute('/blog', BlogPage, 'blog'),
  createRoute('/blog/:slug', BlogSinglePage, 'blog-single'),
  createRoute('/login', LoginPage, 'login'),
  createRoute('/register', RegisterPage, 'register'),
  createRoute('*', NotFoundPage, 'not-found'),
];

export const router = createBrowserRouter([
  { element: <RootLayout />, children: routes },
]);

export const getRouteByName = (name) => {
  const route = routes.find((r) => r.name === name);
  return route ? route.path : '/';
};

export const generatePath = (name, params = {}) => {
  let path = getRouteByName(name);
  Object.keys(params).forEach((key) => {
    path = path.replace(`:${key}`, params[key]);
  });
  return path;
};
