import { enableProdMode, NgZone } from '@angular/core';

import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';
import { Router, NavigationStart } from '@angular/router';

import { singleSpaAngular, getSingleSpaExtraProviders } from 'single-spa-angular';


import { AppModule } from './app/app.module';
import { environment } from './environments/environment';
import { singleSpaPropsSubject } from './single-spa/single-spa-props';

if (environment.production) {
  enableProdMode();
}

const lifecycles = singleSpaAngular({
  bootstrapFunction: singleSpaProps => {
    singleSpaPropsSubject.next(singleSpaProps);
    return platformBrowserDynamic(getSingleSpaExtraProviders()).bootstrapModule(AppModule);
  },
  template: '<angular-child-app />',
  domElementGetter: () => {
    // 获取容器元素，确保它存在
    const container = document.getElementById('single-spa-application:angular-app');
    if (!container) {
      console.error('Container element #single-spa-application:angular-app not found');
      throw new Error('Container element #single-spa-application:angular-app not found');
    }
    console.log('Angular app mounting to:', container);
    console.log('Container parent:', container.parentElement);
    return container as HTMLElement;
  },
  Router,
  NavigationStart,
  NgZone,
});

export const bootstrap = lifecycles.bootstrap;
export const mount = lifecycles.mount;
export const unmount = lifecycles.unmount;

// 确保 SystemJS 能正确加载
export default {
  bootstrap,
  mount,
  unmount,
};
