import { AccessibilityInfo, Dimensions, I18nManager, NativeModules, Platform, StatusBar } from 'react-native'
import { initialWindowMetrics } from 'react-native-safe-area-context'
import DeviceInfo from 'react-native-device-info'

import { isNumber } from './format'

const orientations = {
  PORTRAIT: 'portrait',
  LANDSCAPE: 'landscape',
}

const isAndroid = Platform.OS === 'android'
const isIOS = Platform.OS === 'ios'
const BuildConfig = NativeModules.BuildConfig

let isTablet: boolean
let statusBarHeight: number
let screenHeight = Dimensions.get('screen').height
let screenWidth = Dimensions.get('screen').width
let windowHeight = Dimensions.get('window').height
let windowWidth = Dimensions.get('window').width

if (screenHeight < screenWidth) {
  [screenHeight, screenWidth] = [screenWidth, screenHeight]
}

if (windowHeight < windowWidth) {
  [windowHeight, windowWidth] = [windowWidth, windowHeight]
}

const baseTableWidth = 375
const baseTableHeight = 553
const baseTableRatio = baseTableWidth / baseTableHeight
const verticalScreenRatio = screenHeight / baseTableHeight
const horizontalScreenRatio = screenWidth / baseTableWidth

let insetTop = 0
let insetBottom = 0
let tableShift = 0
let tableWidth = 0
let tableHeight = 0
let tableRatio = 0
let tableScale = 0
let tableTabsTop = 0

function setStatusBarHeight() {
  const { StatusBarManager } = NativeModules
  statusBarHeight = 0 // so there will be a value for any case
  statusBarHeight = isIOS ? 20 : StatusBarManager.HEIGHT
  if (isIOS) {
    // override guesstimate height with the actual height from StatusBarManager
    StatusBarManager.getHeight((data: any) => (statusBarHeight = data.height))
  }
}

function getAspectRatio() {
  return screenWidth < screenHeight
    ? screenHeight / screenWidth
    : screenWidth / screenHeight
}

const getSystemName = (): string => {
  try {
    return DeviceInfo.getSystemName()
  } catch (e) {
    return "NOT_FOUND"
  }
}

const getSystemVersion = (): string => {
  try {
    return DeviceInfo.getSystemVersion()
  } catch (e) {
    return "NOT_FOUND"
  }
}

const getModel = (): string => {
  try {
    return DeviceInfo.getModel()
  } catch (e) {
    return "NOT_FOUND"
  }
}

const getUniqueId = (): string => {
  try {
    return DeviceInfo.getUniqueId()
  } catch (e) {
    return "NOT_FOUND"
  }
}

const getAppType = (): number => {
  try {
    if (BuildConfig.APP_TYPE === 'free') {
      switch (Platform.OS) {
        case "ios":
          return 16
        case "android":
          return 17
        default:
          return 20
      }
    } else if (BuildConfig.APP_TYPE === 'school') {
      switch (Platform.OS) {
        case "ios":
          return 27
        case "android":
          return 28
        default:
          return 29
      }
    } else {
      switch (Platform.OS) {
        case "ios":
          return 12
        case "android":
          return 13
        default:
          return 14
      }
    }
  } catch (e) {
    return 14
  }
}

function isIphoneX() {
  return isIOS && !Platform['isPad'] && !Platform['isTVOS'] && (screenHeight >= 812 || screenWidth >= 812)
}

function getOrientation(height: number, width: number) {
  return width < height ? orientations.PORTRAIT : orientations.LANDSCAPE
}

function initializeTable() {
  const tableHeaderHeight = 60
  const tableFooterHeight = 60

  insetTop = initialWindowMetrics?.insets?.top || 0
  insetBottom = initialWindowMetrics?.insets?.bottom || 0

  const availableHeight = screenHeight - insetTop - insetBottom - tableHeaderHeight - tableFooterHeight

  tableWidth = screenWidth
  tableHeight = screenWidth / baseTableRatio
  tableRatio = baseTableRatio
  tableScale = tableHeight / baseTableHeight
  tableShift = insetTop + tableHeaderHeight + availableHeight / 2 - tableHeight / 2
  tableTabsTop = isAndroid ? (insetTop || StatusBar.currentHeight * tableScale) : insetTop
}

export function updateConstants(dimensions: any) {
  screenHeight = dimensions.screen.height
  screenWidth = dimensions.screen.width
  windowWidth = dimensions.window.width
  windowHeight = dimensions.window.height

  setStatusBarHeight()
}

isTablet = Platform['isPad'] || (getAspectRatio() < 1.6 && Math.max(screenWidth, screenHeight) >= 900)

const accessibility = { isScreenReaderEnabled: false }

function handleScreenReaderChanged(isScreenReaderEnabled) {
  accessibility.isScreenReaderEnabled = isScreenReaderEnabled as boolean
}

function setAccessibility() {
  AccessibilityInfo.isScreenReaderEnabled().then(isScreenReaderEnabled => {
    accessibility.isScreenReaderEnabled = isScreenReaderEnabled
  })
}

export const Device = {
  orientations,

  isAndroid,
  isIOS,
  isRTL: I18nManager.isRTL,

  getAndroidVersion: () => { return isAndroid ? parseInt(Platform.Version as string, 10) : undefined },

  get insetTop() { return insetTop },
  get insetBottom() { return insetBottom },
  get tableShift() { return tableShift },
  get tableWidth() { return tableWidth },
  get tableHeight() { return tableHeight },
  get tableRatio() { return tableRatio },
  get tableScale() { return tableScale },

  get accessibility() { return accessibility },
  get orientation() { return getOrientation(screenHeight, screenWidth) },
  get isLandscape() { return getOrientation(screenHeight, screenWidth) === orientations.LANDSCAPE },
  get screenWidth() { return screenWidth },
  get screenHeight() { return screenHeight },
  get windowWidth() { return windowWidth },
  get windowHeight() { return windowHeight },
  get isSmallScreen() { return screenWidth <= 340 },
  get isShortScreen() { return screenHeight <= 600 },
  get screenAspectRatio() { return getAspectRatio() },
  get isTablet() { return isTablet },
  get tabBarHeight() { return 55 },
  set isTablet(value: boolean) { isTablet = value },
  get statusBarHeight() { return statusBarHeight },
  get appType() { return getAppType() },
  get uniqueId() { return getUniqueId() },
  get model() { return getModel() },
  get systemName() { return getSystemName() },
  get systemVersion() { return getSystemVersion() },
  get tableTabsTop() { return tableTabsTop },

  getSafeAreaInsets: () => {
    const orientation = getOrientation(screenHeight, screenWidth)
    return orientation === orientations.LANDSCAPE
      ? { left: 44, right: 44, bottom: 24, top: 0 }
      : { left: 0, right: 0, bottom: 34, top: 44 }
  },

  get isIphoneX() { return isIphoneX() },

  addDimensionsEventListener: (callback: any) => {
    Dimensions.addEventListener('change', callback)
  },

  removeDimensionsEventListener: (callback: any) => {
    Dimensions.removeEventListener('change', callback)
  },

  verticalScale: (value) => {
    return isNumber(value) ? verticalScreenRatio * value : value
  },

  horizontalScale: (value) => {
    return isNumber(value) ? horizontalScreenRatio * value : value
  },

  get mode (): string {
    return BuildConfig.MODE
  },

  get isProd (): boolean {
    return BuildConfig.MODE === 'prod'
  },

  get isTest (): boolean {
    return BuildConfig.MODE === 'test'
  },

  get buildType (): string {
    return BuildConfig.BUILD_TYPE
  },

  get isDebug(): boolean {
    return BuildConfig.BUILD_TYPE === 'debug'
  },

  get isStaging(): boolean {
    return BuildConfig.BUILD_TYPE === 'staging'
  },

  get isRelease(): boolean {
    return BuildConfig.BUILD_TYPE === 'release'
  },

  get isFree(): boolean {
    return BuildConfig.APP_TYPE === 'free'
  },

  get isSchool(): boolean {
    return BuildConfig.APP_TYPE === 'school'
  },

}

setAccessibility()

setStatusBarHeight()

initializeTable()

AccessibilityInfo.addEventListener('screenReaderChanged', handleScreenReaderChanged)

Dimensions.addEventListener('change', updateConstants)
//
// const ED = require('expo-device')
// const UA = [
//   `${ED.modelName} `,
//   `${ED.manufacturer} `,
//   `${ED.brand} (`,
//   `${Platform.OS} `,
//   `${ED.osVersion}; Build/`,
//   `${ED.osBuildId};)`,
// ]
// console.log(JSON.stringify(UA, null, 2))
// console.log(Device.model)
// console.log(DeviceInfo.getBrand())
// console.log(DeviceInfo.getManufacturerSync())
// console.log(DeviceInfo.getBuildIdSync())
// console.log(DeviceInfo.getSystemName())
//
// console.log(Device.systemVersion)
// console.log(DeviceInfo.getVersion())

// Object.keys(DeviceInfo).forEach((key) => {
//   const result = DeviceInfo[key]()
//   if (result instanceof Promise) {
//
//   } else {
//     console.log(key, JSON.stringify(result))
//
//   }
// })
// console.log(Object.keys(DeviceInfo))
