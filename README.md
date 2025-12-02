# 微前端应用项目

这是一个基于 Single SPA 的微前端架构示例项目，包含：

1. **root-app**: Angular 18 基座应用（使用 Angular CLI 创建）
2. **react-app**: React 18 子应用
3. **angular-app**: Angular 18 子应用（使用 Angular CLI 创建）

## 技术栈

- **Single SPA**: 微前端框架
- **SystemJS**: 模块加载器（用于加载子应用）
- **Angular CLI**: Angular 项目构建工具
- **Webpack**: 打包工具（通过 Angular CLI 和独立配置）
- **Angular 18**: 基座和子应用框架
- **React 18**: 子应用框架
- **TypeScript**: 类型安全的 JavaScript

## 项目结构

```
microfrontend/
├── root-app/          # Angular 基座应用 (端口 4200)
├── react-app/         # React 子应用 (端口 4201)
├── angular-app/       # Angular 子应用 (端口 4202)
└── README.md
```

## 安装依赖

### 方式一：使用根目录脚本（推荐）

```bash
npm run install:all
```

### 方式二：手动安装

在每个项目目录下运行：

```bash
# 安装基座应用依赖
cd root-app
npm install

# 安装 React 子应用依赖
cd ../react-app
npm install

# 安装 Angular 子应用依赖
cd ../angular-app
npm install
```

## 启动项目

需要同时启动三个应用：

### 方式一：使用启动脚本（推荐）

```bash
./start-all.sh
```

### 方式二：使用根目录脚本

在三个不同的终端窗口中分别运行：

```bash
# 终端 1 - 启动基座应用
npm run start:root

# 终端 2 - 启动 React 子应用
npm run start:react

# 终端 3 - 启动 Angular 子应用
npm run start:angular
```

### 方式三：手动启动

在每个项目目录下运行：

```bash
# 终端 1 - 启动基座应用
cd root-app
npm start
# 基座应用将在 http://localhost:4200 运行

# 终端 2 - 启动 React 子应用
cd react-app
npm start
# React 子应用将在 http://localhost:4201 运行

# 终端 3 - 启动 Angular 子应用
# 注意: Angular 子应用需要先构建，然后部署静态文件
cd angular-app
# 先构建应用
npm run build:single-spa:angular-app
# 然后启动静态文件服务器
npm run serve:dist
# Angular 子应用将在 http://localhost:4202 运行
```

## 访问应用

打开浏览器访问 http://localhost:4200，你可以：

- 点击导航栏的"首页"查看基座应用
- 点击"React 应用"查看 React 子应用
- 点击"Angular 应用"查看 Angular 子应用

## 构建生产版本

### 方式一：使用根目录脚本

```bash
npm run build:all
```

### 方式二：手动构建

在每个项目目录下运行：

```bash
# 构建基座应用
cd root-app
npm run build

# 构建 React 子应用
cd ../react-app
npm run build

# 构建 Angular 子应用
cd ../angular-app
npm run build:single-spa:angular-app
```

构建后的文件将输出到各项目的 `dist` 目录。

## Angular 子应用特殊说明

Angular 子应用 (`angular-app`) 需要特殊的构建和部署流程：

### 开发环境

Angular 子应用需要先构建，然后使用静态文件服务器部署：

```bash
cd angular-app

# 1. 构建应用（生成 SystemJS 格式的文件）
npm run build:single-spa:angular-app

# 2. 启动静态文件服务器
npm run serve:dist
```

**注意**: 
- 构建命令会生成 `dist/angular-app/angular-app.js` 文件
- 静态文件服务器使用 `http-server`，配置了 CORS 和正确的 MIME 类型
- 如果修改了代码，需要重新构建才能看到更改

### 生产环境

生产环境部署步骤：

```bash
cd angular-app

# 1. 构建生产版本
npm run build:single-spa:angular-app

# 2. 部署 dist/angular-app 目录到静态文件服务器
# 可以使用 nginx、Apache 或其他静态文件服务器
# 确保配置了正确的 CORS 头和 MIME 类型
```

### 开发模式（可选）

如果需要开发模式（支持热重载），可以使用：

```bash
cd angular-app
npm run watch
# 然后在另一个终端运行
npm run serve:dist
```

`watch` 模式会在代码更改时自动重新构建。

## 配置说明

### Import Map

基座应用使用 SystemJS 的 import-map 来加载子应用。配置在 `root-app/src/index.html` 中：

```html
<script type="systemjs-importmap">
  {
    "imports": {
      "single-spa": "https://cdn.jsdelivr.net/npm/single-spa@6/lib/system/single-spa.min.js",
      "react": "https://cdn.jsdelivr.net/npm/react@18/umd/react.production.min.js",
      "react-dom": "https://cdn.jsdelivr.net/npm/react-dom@18/umd/react-dom.production.min.js",
      "react-app": "http://localhost:4201/react-app.js",
      "angular-app": "http://localhost:4202/angular-app.js"
    }
  }
</script>
```

### 组件选择器

为了避免组件选择器冲突，项目使用了不同的选择器：

- **root-app**: 使用 `app-root` 选择器（在 `root-app/src/index.html` 中）
- **angular-app**: 使用 `angular-child-app` 选择器（在 `angular-app/src/app/app.ts` 中）

### 路由配置

#### root-app 路由

- `/home`: 基座应用的首页
- `/react-app`: React 子应用（由 Single SPA 管理）
- `/angular-app`: Angular 子应用（由 Single SPA 管理）

#### angular-app 路由

- Angular 子应用不需要自己的路由，所有路由由 root-app 和 Single SPA 管理
- 路由配置为空数组，并禁用了初始导航以避免冲突

### Angular CLI 配置

Angular 项目使用 Angular CLI 和 `@angular-builders/custom-webpack` 进行构建：

- **基座应用**: 
  - 使用 `src/main.ts` 作为入口
  - 正常 Angular 应用，不需要特殊 webpack 配置
  - 使用 `@angular-devkit/build-angular` 构建器

- **Angular 子应用**: 
  - 使用 `src/main.single-spa.ts` 作为入口
  - 通过 `extra-webpack.config.js` 配置为 SystemJS 格式输出
  - 使用 `@angular-builders/custom-webpack` 构建器
  - 输出文件名为 `angular-app.js`
  - 禁用代码分割，确保只有一个输出文件

### Webpack 配置

- **基座应用**: 不需要特殊 webpack 配置
- **Angular 子应用**: 
  - 通过 `extra-webpack.config.js` 配置为 SystemJS 格式输出
  - 配置 `output.library.type: 'system'`
  - 禁用代码分割（`splitChunks: false`, `runtimeChunk: false`）
  - 设置 `externals: ['single-spa']`
- **React 子应用**: 
  - 使用独立的 `webpack.config.js` 配置
  - 输出为 SystemJS 格式
  - 设置 `externals: ['single-spa', 'react', 'react-dom']`

## 注意事项

1. **确保三个应用同时运行**: 基座应用依赖子应用，必须同时启动
2. **端口配置**: 
   - root-app: 4200
   - react-app: 4201
   - angular-app: 4202
3. **Angular 子应用构建**: 
   - angular-app 需要先构建才能运行（使用 `npm run build:single-spa:angular-app`）
   - 构建后会生成 `dist/angular-app/angular-app.js` 文件
   - 然后使用 `npm run serve:dist` 启动静态文件服务器
   - 如果修改了代码，需要重新构建才能看到更改
4. **CORS 配置**: 子应用需要启用 CORS，确保基座应用可以加载
5. **组件选择器**: root-app 和 angular-app 使用不同的选择器避免冲突
   - root-app: `app-root`
   - angular-app: `angular-child-app`
6. **路由管理**: 
   - root-app 管理自己的路由（如 `/home`）
   - Single SPA 管理子应用的路由（`/react-app`, `/angular-app`）
   - angular-app 的路由被禁用，避免冲突
7. **生产环境**: 需要更新 import-map 中的 URL 为实际部署地址
8. **Zone.js**: Angular 应用需要 Zone.js，确保在 `main.ts` 中导入
9. **静态文件服务器**: angular-app 使用 `http-server` 部署，确保配置了正确的 MIME 类型（`.js` 文件为 `application/javascript`）

## 项目创建说明

### Angular 基座应用

使用 Angular CLI 创建：

```bash
ng new root-app --routing --style=css
cd root-app
ng add single-spa-angular --project root-app
```

然后需要：
- 修改 `src/main.ts` 注册子应用
- 配置路由，避免与 Single SPA 管理的路由冲突
- 在模板中添加子应用的容器元素

### Angular 子应用

使用 Angular CLI 创建：

```bash
ng new angular-app --routing --style=css
cd angular-app
ng add single-spa-angular --project angular-app
```

然后需要：
- 修改组件选择器为 `angular-child-app`（避免与基座应用冲突）
- 配置 `extra-webpack.config.js` 输出为 SystemJS 格式
- 禁用路由的初始导航
- 配置 `angular.json` 使用 `@angular-builders/custom-webpack`

### React 子应用

手动配置 webpack 和 single-spa-react：

1. 创建项目并安装依赖
2. 配置 `webpack.config.js` 输出为 SystemJS 格式
3. 创建 `src/react-app.tsx` 作为 Single SPA 入口
4. 配置 `single-spa-react` 生命周期函数

## 常见问题

### 1. angular-app 替换了整个 root-app 的视图

**原因**: 组件选择器冲突

**解决方案**: 确保 angular-app 使用 `angular-child-app` 选择器，并在 `main.single-spa.ts` 中使用 `<angular-child-app />` 模板

### 2. 路由跳转到 home

**原因**: Angular 路由与 Single SPA 路由冲突

**解决方案**: 
- root-app 的路由配置中，为 Single SPA 管理的路径使用空组件
- 使用 `navigateToUrl` 进行导航，而不是 Angular Router
- angular-app 禁用路由的初始导航

### 3. SystemJS 加载错误

**原因**: 文件格式不正确或 MIME 类型错误

**解决方案**: 
- 确保 webpack 配置输出为 SystemJS 格式
- 使用 `http-server` 时配置正确的 MIME 类型
- 检查 import-map 中的 URL 是否正确

### 4. CORS 错误

**原因**: 子应用未启用 CORS

**解决方案**: 
- Angular CLI: 使用 `--host 0.0.0.0` 和 `--disable-host-check`
- webpack-dev-server: 配置 `headers: { 'Access-Control-Allow-Origin': '*' }`
- http-server: 使用 `--cors` 参数
