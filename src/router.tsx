import HomePage from './pages/HomePage';
import { RootRoute, Route, lazyRouteComponent } from '@tanstack/react-router';
import App from './App';
import { ErrorMessage } from './components/StatusMessage';

// Pages other than the home page are loaded only when visited,
// so their code is not downloaded on the first page load.
const AboutPage = lazyRouteComponent(() => import('./pages/AboutPage'));
const ContactPage = lazyRouteComponent(() => import('./pages/ContactPage'));
const ProductDetailPage = lazyRouteComponent(() => import('./pages/ProductDetailPage'));
const CartPage = lazyRouteComponent(() => import('./pages/CartPage'));
const CheckoutSuccessPage = lazyRouteComponent(() => import('./pages/CheckoutSuccessPage'));
const NotFoundPage = lazyRouteComponent(() => import('./pages/NotFoundPage'));

const rootRoute = new RootRoute({
  component: App,
  // Fallback if a page crashes while rendering
  errorComponent: ({ reset }) => (
    <ErrorMessage
      message="An unexpected error occurred on this page."
      onRetry={reset}
      showHomeLink
    />
  ),
});

const contactRoute = new Route({
  getParentRoute: () => rootRoute,
  path: '/contact',
  component: ContactPage,
});

const indexRoute = new Route({
  getParentRoute: () => rootRoute,
  path: '/',
  component: HomePage,
});

const aboutRoute = new Route({
  getParentRoute: () => rootRoute,
  path: '/about',
  component: AboutPage,
});

const productDetailRoute = new Route({
  getParentRoute: () => rootRoute,
  path: '/product/$productId',
  component: ProductDetailPage,
});

const cartRoute = new Route({
  getParentRoute: () => rootRoute,
  path: '/cart',
  component: CartPage,
});

const checkoutSuccessRoute = new Route({
  getParentRoute: () => rootRoute,
  path: '/checkoutSuccess',
  component: CheckoutSuccessPage,
});

export const routeTree = rootRoute.addChildren([
  indexRoute,
  aboutRoute,
  contactRoute,
  productDetailRoute,
  cartRoute,
  checkoutSuccessRoute,
  new Route({
    getParentRoute: () => rootRoute,
    path: '*',
    component: NotFoundPage,
  }),
]);
