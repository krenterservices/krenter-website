import { RenderMode, ServerRoute } from '@angular/ssr';
import { routes } from './app.routes';

const isAdmin = (path: string) => path.startsWith('admin/') || path === 'deletion-requests';

export const serverRoutes: ServerRoute[] = [
  ...routes
    .map(route => route.path ?? '')
    .filter(path => path !== '**')
    // Who is signed in is only known in the browser
    .map((path): ServerRoute =>
      isAdmin(path) ? { path, renderMode: RenderMode.Client } : { path, renderMode: RenderMode.Prerender }
    ),
  // Any other address: the "Page Not Found" page, with the right status
  { path: '**', renderMode: RenderMode.Server, status: 404 },
];
