// 基座应用不需要 single-spa webpack 配置，因为它不是作为子应用
module.exports = (config, options) => {
  // 基座应用正常打包，不需要特殊配置
  return config;
};
