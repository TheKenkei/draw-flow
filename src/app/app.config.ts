import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { Block } from './block/block';
import { DfArrowhead, provideNgDrawFlowConfigs } from '@ng-draw-flow/core';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideNgDrawFlowConfigs({
      nodes: {
        [Block.type]: Block,
      },
      connection: {
        arrowhead: { type: DfArrowhead.Arrow },
      },
    }),
  ],
};
