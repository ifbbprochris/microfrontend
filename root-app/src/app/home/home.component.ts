import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  standalone: true,
  template: `
    <div class="home">
      <h2>欢迎使用微前端应用</h2>
      <p>这是一个基于 Single SPA 的微前端架构示例</p>
      <div class="features">
        <div class="feature">
          <h3>基座应用</h3>
          <p>使用 Angular 18 构建</p>
        </div>
        <div class="feature">
          <h3>React 子应用</h3>
          <p>使用 React 18 构建</p>
        </div>
        <div class="feature">
          <h3>Angular 子应用</h3>
          <p>使用 Angular 18 构建</p>
        </div>
      </div>
      <p class="info">点击上方导航栏切换不同的子应用</p>
    </div>
  `,
  styles: [`
    .home {
      padding: 20px;
      text-align: center;
    }
    h2 {
      color: #1976d2;
      margin-bottom: 10px;
    }
    .features {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 20px;
      margin: 30px 0;
    }
    .feature {
      padding: 20px;
      background: white;
      border-radius: 8px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }
    .feature h3 {
      color: #333;
      margin-bottom: 10px;
    }
    .feature p {
      color: #666;
      margin: 0;
    }
    .info {
      color: #666;
      font-style: italic;
      margin-top: 20px;
    }
  `],
})
export class HomeComponent {}

