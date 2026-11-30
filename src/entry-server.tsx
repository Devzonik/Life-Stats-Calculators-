import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';
import App from './App';
import { buildRouteMetadata, type RouteSeoMetadata } from './seoHelpers';
import { BLOG_POSTS } from './blogData';

export { BLOG_POSTS };

export function render(url: string): { html: string; metadata: RouteSeoMetadata } {
  const html = renderToString(
    <StrictMode>
      <MemoryRouter initialEntries={[url]}>
        <App />
      </MemoryRouter>
    </StrictMode>
  );
  const metadata = buildRouteMetadata(url);
  return { html, metadata };
}
