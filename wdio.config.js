/* eslint-disable @typescript-eslint/camelcase */
import { any } from 'ramda'

const path = require("path")

const apk = path.resolve(__dirname, '../android/app/build/outputs/apk/release/app-testing.apk')
const app = path.resolve(__dirname, '../ios/build/app-testing.ipa')

const browserstackConfig = {
  user: process.env.BROWSERSTACK_USERNAME,
  key: process.env.BROWSERSTACK_ACCESS_KEY,
  host: 'hub.browserstack.com',
  port: 443,
  protocol: 'https',
  capabilities: process.env.IOS
    ? {
      app: process.env.BROWSERSTACK_APP_ID,
      name: 'ios_appium_test',
      build: 'webdriver-browserstack',
      device: 'iPhone 11 Pro',
      automationName: 'XCUITest',
      os_version: "13.2",
      'browserstack.debug': true // Is this required?
    } : {
      app: process.env.BROWSERSTACK_APP_ID,
      name: 'android_appium_test',
      build: 'webdriver-browserstack',
      device: 'Google Pixel 3',
      browserName: 'android', // Is this required?
      platformName: 'android',
      os_version: '9.0',
      'browserstack.debug': true // Is this required?
    },
}

const locallyConfig = {
  host: '127.0.0.1',
  port: 4723,
  protocol: 'http',
  appium: {
    command: 'appium',
  },
  capabilities: process.env.IOS ? {
    maxInstances: 1,
    platformName: "iOS",
    platformVersion: "13.4",
    deviceName: "iPhone 8 Plus",
    automationName: 'XCUITest',
    app: app,
  } : {
    maxInstances: 1,
    platformName: 'Android',
    deviceName: 'Pixel API 28',
    automationName: 'UiAutomator2',
    platformVersion: '9',
    bundleID: "com.newpokerbase",
    appPackage: "com.newpokerbase",
    appActivity: "com.zoontek.rnbootsplash.RNBootSplashActivity",
    app: apk,
  }
}

const wdioConfig: any = {
  logLevel: 'error',
  coloredLogs: true,
  connectionRetryCount: 3,
  waitforTimeout: 360000,
  connectionRetryTimeout: 360000,
  ...(process.env.BROWSERSTACK ? browserstackConfig : locallyConfig),
}

export default wdioConfig
