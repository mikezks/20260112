const ModuleFederationPlugin = require("webpack/lib/container/ModuleFederationPlugin");

module.exports = {
  output: {
    publicPath: "auto",
    uniqueName: "ng12shell"
  },
  optimization: {
    // Only needed to bypass a temporary bug
    runtimeChunk: false
  },
  plugins: [
    new ModuleFederationPlugin({
      
        // For remotes (please adjust)
        name: "ng12shell",
        library: { type: "var", name: "ng12shell" },
        filename: "remoteEntry.js",
        exposes: {
          './bootstrap': './projects/ng12-shell/src/bootstrap.ts',
        },        

        shared: {
          "@angular/animations": { requiredVersion: '12.2.17' }, 
          "@angular/common": { requiredVersion: '12.2.17' }, 
          "@angular/core": { requiredVersion: '12.2.17' }, 
          "@angular/elements": { requiredVersion: '12.2.17' }, 
          "@angular/forms": { requiredVersion: '12.2.17' }, 
          "@angular/platform-browser": { requiredVersion: '12.2.17' }, 
          "@angular/platform-browser-dynamic": { requiredVersion: '12.2.17' }, 
          "@angular/router": { requiredVersion: '12.2.17' },
          "rxjs": { requiredVersion: '6.6.7' }
        }
      })
  ],
};