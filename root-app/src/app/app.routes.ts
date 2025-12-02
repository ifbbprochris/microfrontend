import { Routes } from '@angular/router';
import { Component } from '@angular/core';
import { HomeComponent } from './home/home.component';

// 空组件，用于 Single SPA 管理的路由
@Component({
  template: '',
  standalone: true,
})
class EmptyComponent {}

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/home',
    pathMatch: 'full',
  },
  {
    path: 'home',
    component: HomeComponent,
  },
  // react-app 和 angular-app 路由由 Single SPA 处理
  // 使用空组件占位，避免 Angular 路由抛出错误
  // pathMatch: 'prefix' 确保匹配所有以这些路径开头的路由
  {
    path: 'react-app',
    component: EmptyComponent,
    pathMatch: 'prefix',
  },
  {
    path: 'angular-app',
    component: EmptyComponent,
    pathMatch: 'prefix',
  },
  // 通配符路由处理其他未匹配的路由，但不重定向
  {
    path: '**',
    component: EmptyComponent,
  },
];
