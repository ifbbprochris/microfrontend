const singleSpaAngularWebpack = require('single-spa-angular/lib/webpack').default;

module.exports = (config, options) => {
  const singleSpaWebpackConfig = singleSpaAngularWebpack(config, options);

  // 强制配置为 SystemJS 格式输出
  // 必须在 singleSpaAngularWebpack 之后设置，并且要完全覆盖 library 配置
  singleSpaWebpackConfig.output = singleSpaWebpackConfig.output || {};
  
  // 完全替换 library 配置为 SystemJS 格式
  singleSpaWebpackConfig.output.library = {
    type: 'system',
  };
  
  // 移除可能存在的其他 library 配置
  delete singleSpaWebpackConfig.output.libraryTarget;
  delete singleSpaWebpackConfig.output.libraryExport;
  
  // 确保输出文件名为 angular-app.js
  singleSpaWebpackConfig.output.filename = 'angular-app.js';
  
  // 禁用代码分割，确保只有一个输出文件
  singleSpaWebpackConfig.optimization = singleSpaWebpackConfig.optimization || {};
  singleSpaWebpackConfig.optimization.splitChunks = false;
  singleSpaWebpackConfig.optimization.runtimeChunk = false;
  
  // 配置 externals
  singleSpaWebpackConfig.externals = ['single-spa'];
  
  // 确保开发服务器能正确提供文件
  if (singleSpaWebpackConfig.devServer) {
    singleSpaWebpackConfig.devServer.headers = {
      'Access-Control-Allow-Origin': '*',
    };
  }

  return singleSpaWebpackConfig;
};
