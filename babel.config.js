const env = require('./app/config/env')
module.exports = api => {
 
    const alias = {
        "@app": "./app",
        "@config": "./app/config"
    }

    if (env.IS_DEV) {
        alias["react-native-branch"] = "./app/mocks/mock"
        alias["@react-native-community/push-notification-ios"] = "./app/mocks/mock"
        alias["@react-native-firebase/app"] = "./app/mocks/mock"
        alias["@react-native-firebase/messaging"] = "./app/mocks/mock"
        alias["react-native-code-push"] = "./app/mocks/mock"
        alias["react-native-fs"] = "./app/mocks/mock"
        alias["rn-update-apk"] = "./app/mocks/mock"
        alias["react-native-push-notification"] =  "./app/mocks/mock"
    } else {
      api.cache(false)
    }

    const plugins = [
      [
        '@babel/plugin-proposal-decorators',
        {
          legacy: true,
        },
      ],
      ['@babel/plugin-proposal-optional-catch-binding'],
      ["module-resolver", { alias }]
    ];
  
    return {
      presets: ['module:metro-react-native-babel-preset'],
      env: {
        production: {},
      },
      plugins,
    }
  }
  
  