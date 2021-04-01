// eslint-disable-next-line react-native/split-platform-components
import { AccessibilityInfo, Dimensions, I18nManager, NativeModules, Platform, PermissionsAndroid } from 'react-native'
import Constants from 'expo-constants'
import { initialWindowMetrics } from 'react-native-safe-area-context'
import { isNumber } from './format'

const orientations = {
  PORTRAIT: 'portrait',
  LANDSCAPE: 'landscape',
}

const isAndroid = Platform.OS === 'android'
const isIOS = Platform.OS === 'ios'

let isTablet: boolean
let statusBarHeight: number
let screenHeight = Dimensions.get('screen').height
let screenWidth = Dimensions.get('screen').width
let windowHeight = Dimensions.get('window').height
let windowWidth = Dimensions.get('window').width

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

function isIphoneX() {
  return isIOS && !Platform['isPad'] && !Platform['isTVOS'] && (screenHeight >= 812 || screenWidth >= 812)
}

function getOrientation(height: number, width: number) {
  return width < height ? orientations.PORTRAIT : orientations.LANDSCAPE
}

function initializeTable() {
  const tableHeaderHeight = 60
  const tableFooterHeight = 60
  const iphoneX = isIphoneX()

  insetTop = initialWindowMetrics.insets.top
  insetBottom = initialWindowMetrics.insets.bottom

  const availableHeight = screenHeight - insetTop - insetBottom - tableHeaderHeight - tableFooterHeight

  tableWidth = screenWidth
  tableHeight = screenWidth / baseTableRatio
  tableRatio = baseTableRatio
  tableScale = tableHeight / baseTableHeight
  tableShift = insetTop + tableHeaderHeight + availableHeight / 2 - tableHeight / 2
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
const BuildConfig = NativeModules.BuildConfig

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

  get isExpo() {
    return Constants.appOwnership === 'expo'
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

  hasAndroidPermission: async (permission) => {
    const hasPermission = await PermissionsAndroid.check(permission)
    if (hasPermission) {
      return true
    }

    const status = await PermissionsAndroid.request(permission)
    return status === 'granted'
  }

}

setAccessibility()

setStatusBarHeight()

initializeTable()

AccessibilityInfo.addEventListener('screenReaderChanged', handleScreenReaderChanged)

Dimensions.addEventListener('change', updateConstants)

export default Device
