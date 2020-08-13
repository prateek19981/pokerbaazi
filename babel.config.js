const path = require('path')
module.exports = api => {
    const alias = {
        "@app": "./app",
        "@config": "./app/config"
    }

    if (api.env('development')) {
        alias["react-native-branch"] = "./app/mocks/mock"
        alias["@react-native-community/push-notification-ios"] = "./app/mocks/mock"
        alias["@react-native-firebase/app"] = "./app/mocks/mock"
        alias["@react-native-firebase/messaging"] = "./app/mocks/mock"
        alias["react-native-code-push"] = "./app/mocks/mock"
        alias["react-native-fs"] = "./app/mocks/mock"
        alias["rn-update-apk"] = "./app/mocks/mock"
       // alias["react-native-push-notification"] = path.join(__dirname,  "./app/mocks/mock")
        alias["react-native-push-notification"] =  "./app/mocks/mock"
        // transform[stderr]: Could not resolve "/Users/admin/Projects/new-poker-base/app/mocks/mock" in file /Users/admin/Projects/new-poker-base/app/services/notification/notification.ts.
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
  
  