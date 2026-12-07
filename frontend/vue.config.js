const { defineConfig } = require('@vue/cli-service')

module.exports = defineConfig({
  transpileDependencies: true,
  publicPath: '/',
  devServer: {
    port: 8080,
    // Same as navigationFallback on Azure: unknown paths load index.html
    historyApiFallback: true
  }
})
