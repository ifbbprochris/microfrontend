import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouterModule } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';

@NgModule({
  declarations: [App],
  imports: [
    BrowserModule,
    RouterModule.forRoot(routes, {
      // 禁用初始导航，避免与 Single SPA 路由冲突
      // single-spa-angular 会处理路由导航
      initialNavigation: 'disabled',
      // 忽略相同 URL 的导航
      onSameUrlNavigation: 'ignore',
    }),
  ],
  providers: [],
  bootstrap: [App],
})
export class AppModule {}

