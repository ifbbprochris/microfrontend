import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive, Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import { navigateToUrl } from 'single-spa';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('root-app');
  currentPath = signal('/home');

  constructor(private router: Router) {
    // 监听 Angular 路由变化，更新当前路径
    // 但跳过 Single SPA 管理的路径，避免干扰 Single SPA 的路由处理
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe((event: any) => {
        const url = event.url;
        // 只更新非 Single SPA 管理的路径
        if (!url.startsWith('/react-app') && !url.startsWith('/angular-app')) {
          this.currentPath.set(url);
        }
      });
    
    // 监听浏览器 URL 变化（包括 Single SPA 管理的路由）
    window.addEventListener('popstate', () => {
      this.currentPath.set(window.location.pathname);
    });
    
    // 初始化当前路径
    const initialPath = window.location.pathname;
    // 如果初始路径是 Single SPA 管理的路径，使用 window.location.pathname
    // 否则使用 Angular 路由的 URL
    if (initialPath.startsWith('/react-app') || initialPath.startsWith('/angular-app')) {
      this.currentPath.set(initialPath);
    } else {
      this.currentPath.set(this.router.url || initialPath);
    }
  }

  isActive(path: string): boolean {
    return this.currentPath().startsWith(path);
  }

  navigateTo(event: Event, path: string): void {
    event.preventDefault();
    console.log('Navigating to:', path);
    // 使用 Single SPA 的 navigateToUrl 函数进行导航
    // 这会更新 URL 并让 Single SPA 检查是否需要激活应用
    try {
      navigateToUrl(path);
      console.log('navigateToUrl called successfully');
    } catch (err) {
      console.error('Error calling navigateToUrl:', err);
      // 如果 navigateToUrl 失败，使用 history.pushState 作为备用方案
      window.history.pushState(null, '', path);
      window.dispatchEvent(new PopStateEvent('popstate', { state: null }));
    }
    // 更新当前路径状态
    this.currentPath.set(path);
  }
}
