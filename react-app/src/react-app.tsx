import React from 'react';
import ReactDOM from 'react-dom/client';
import singleSpaReact from 'single-spa-react';
import App from './App';

const lifecycles = singleSpaReact({
  React,
  ReactDOM,
  rootComponent: App,
  domElementGetter: () => document.getElementById('single-spa-application:react-app') as HTMLElement,
  errorBoundary(err, info, props) {
    return (
      <div style={{ padding: '20px', color: 'red' }}>
        <h2>React App Error</h2>
        <p>{err.message}</p>
      </div>
    );
  },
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

