import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { App } from './App';
import type { AppStateSnapshot } from './types/domain';
import { buildHeadMeta } from './utils/seoHead';

export function render(url: string, initialState: AppStateSnapshot) {
  const { headTags, statusCode } = buildHeadMeta(url, initialState);
  const html = renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <App initialState={initialState} />
      </StaticRouter>
    </StrictMode>
  );

  return { html, headTags, statusCode };
}
