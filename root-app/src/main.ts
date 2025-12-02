import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
import { registerApplication, start } from 'single-spa';

// 声明 System 类型（从 SystemJS）
declare const System: {
  import(name: string): Promise<any>;
};

// 等待 SystemJS 加载完成
function waitForSystemJS(): Promise<void> {
  return new Promise((resolve) => {
    if (typeof (window as any).System !== 'undefined') {
      resolve();
    } else {
      const checkInterval = setInterval(() => {
        if (typeof (window as any).System !== 'undefined') {
          clearInterval(checkInterval);
          resolve();
        }
      }, 50);
      
      // 超时保护
      setTimeout(() => {
        clearInterval(checkInterval);
        console.warn('SystemJS not loaded, but continuing...');
        resolve();
      }, 5000);
    }
  });
}

// 初始化 Single SPA
async function initSingleSpa() {
  try {
    await waitForSystemJS();

    // Register React app
    registerApplication({
      name: 'react-app',
      app: () => System.import('react-app').then((module: any) => {
        // SystemJS 返回的模块可能包含 default 或直接包含导出
        return module.default || module;
      }),
      activeWhen: (location: Location) => location.pathname.startsWith('/react-app'),
    });

    // Register Angular app
    registerApplication({
      name: 'angular-app',
      app: () => {
        return System.import('angular-app')
          .then((module: any) => {
            console.log('Angular app module loaded:', module);
            // SystemJS 返回的模块可能包含 default 或直接包含导出
            const app = module.default || module;
            if (!app || typeof app.bootstrap !== 'function') {
              console.error('Invalid angular-app module:', app);
              throw new Error('angular-app module does not export bootstrap, mount, unmount');
            }
            return app;
          })
          .catch((err: any) => {
            console.error('Failed to load angular-app:', err);
            throw err;
          });
      },
      activeWhen: (location: Location) => location.pathname.startsWith('/angular-app'),
    });

    // Start Single SPA
    start();
  } catch (err) {
    console.error('Failed to initialize single-spa:', err);
  }
}

// 初始化 Single SPA
initSingleSpa();

// Bootstrap root Angular app
bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));
