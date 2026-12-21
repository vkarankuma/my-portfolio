import { renderToString } from 'react-dom/server';
import { App } from './App';
import {
  ROUTE_SEO,
  getStructuredDataForRoute,
  type AppRoute,
  type RouteSeoMeta,
} from './data/seo';

export interface PrerenderResult {
  html: string;
  meta: RouteSeoMeta;
  jsonLd: Record<string, unknown>;
}

export function renderRoute(route: AppRoute): PrerenderResult {
  const html = renderToString(<App initialRoute={route} isPrerendered />);
  return {
    html,
    meta: ROUTE_SEO[route],
    jsonLd: getStructuredDataForRoute(route),
  };
}
