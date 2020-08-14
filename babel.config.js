const env = require('./app/config/env')
module.exports = api => {
    api.cache(false)

    const alias = {
        "@app": "./app",
        "@config": "./app/config"
    }
  
    if (env.IS_DEV) {
        alias["react-native-branch"] = "./storybook/stories/services-screen/react-native-branch.d.ts"
        alias["@react-native-community/push-notification-ios"] = "./app/services/notification/push-notification-ios.d.ts"
        alias["react-native-push-notification"] =  "./app/services/notification/push-notification.d.ts"
        alias["@react-native-firebase/messaging"] = "./app/services/fcm/firebase.d.ts"
        alias["react-native-code-push"] = "./app/services/updater/react-native-code-push.d.ts"
        alias["react-native-fs"] = "./app/services/updater/react-native-fs.d.ts"
    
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
  
  