import 'react-native-reanimated'
import React, { FunctionComponent, useEffect, useMemo, useRef, useState } from 'react'
import { AppState, AppStateStatus, LogBox } from 'react-native'
import { NavigationContainer } from '@react-navigation/native'
import * as ReactScreens from 'react-native-screens'
import { observer } from 'mobx-react-lite'
import { activateKeepAwakeAsync } from 'expo-keep-awake'
import { GestureHandlerRootView } from 'react-native-gesture-handler'
import { PortalProvider } from '@gorhom/portal'

import { CustomSafeAreaAssets, FloatingVideo, OutageNudge, Toaster } from '@components'
import { RootNavigator } from '@navigation'
import { initStore, RootStore, RootStoreProvider, StoreRef } from '@models'
import {
  AudioPlayer,
  Biometrics,
  Device,
  getAppInstanceId,
  handleNotification,
  handleNotificationClicked,
  PACK_VERSION,
  RootNavigation,
  Storage,
  RequestTrace,
  getUnixTimeStamp,
  TraceUtils
} from '@utils'
import { ApiService, addNotificationListener, CleverTap, initFirebaseMessaging, Logger, startNetworkLogging, ErrorHandler, ConnectorService, getNewFirebaseToken, getDecodedTokenResult } from '@services'
import { config } from '@config'
import { BottomSheetModalProvider } from '@gorhom/bottom-sheet'
import * as RNFS from 'react-native-fs'
import FirebasePerf from '@react-native-firebase/perf'
import { ENV } from './constants/connector.constants'
import Crashlytics from '@react-native-firebase/crashlytics'
import { getScreen } from '@screens'
import { ApolloProvider } from '@apollo/client'
import { client } from './services/apollo-client'

ReactScreens.enableScreens()
const GestureRootViewStyle = { flex: 1 }

interface AppProps {
  UIApplicationLaunchOptionsRemoteNotificationKey?: any
}

// `new NativeEventEmitter()` was called with a non-null argument without the required `addListener` method.
// react-native-sound, hyper-sdk-react, TrueCallerAuthPackage
// https://stackoverflow.com/questions/69538962/new-nativeeventemitter-was-called-with-a-non-null-argument-without-the-requir
LogBox.ignoreLogs([
  'device_result_state',
  'new NativeEventEmitter',
  'Non-serializable values were found in the navigation state',
  'POP_TO_TOP',
  'firebase.perf.HttpMetric'
])

let NetworkLogsComponent = null

const App: FunctionComponent<AppProps> = observer((props: AppProps) => {

  const [canRenderApp, setCanRenderApp] = useState(false) // #1 - Set true to trigger app JSX rendering (everything).

  const rootStoreRef = useRef<RootStore>(null)
  const appStateRef = useRef(AppState.currentState)

  const appStateListener = useRef((nextAppState: AppStateStatus) => {
    if (!StoreRef.store) return
    const appState = appStateRef.current
    if (appState !== 'active' && nextAppState === 'active') { // MAXIMIZE
      StoreRef.store.setAppMinimized(false)
    } else if (['unknown', 'active'].includes(appState) && nextAppState !== 'active') { // MINIMIZE
      AudioPlayer.stopAllAudio()
      StoreRef.store.setAppMinimized(true)
    }
    appStateRef.current = nextAppState
  }).current

  const appNotificationListener = useRef((remoteMessage: ObjectType) => {
    handleNotification(remoteMessage)
  }).current

  const logout = () => StoreRef.store.logout()

  const getCommonRequestPayload = async () => {
    const appInstanceId = await getAppInstanceId()
    return { app_instance_id: appInstanceId, app_type: Device.appType }
  }

  const appInitialize = async () => {
    Storage.init({ securely: Device.isProd, logger: Logger })
    StoreRef.store = rootStoreRef.current = await initStore()
    ErrorHandler.init({ logger: Logger, isRelease: Device.isRelease })

    if (!Device.isRelease && StoreRef.store.DebuggerStore.networkLoggingEnabled) {
      startNetworkLogging({ forceEnable: true })
    }

    Logger.setEnableLogs(StoreRef.store.DebuggerStore.logsEnabled)

    initFirebaseMessaging(StoreRef.store.AuthStore.updateFirebaseDeviceToken, handleNotificationClicked)
    addNotificationListener(appNotificationListener)

    AppState.addEventListener('change', appStateListener)
    CleverTap.init()
    CleverTap.addNotificationClickedListener(handleNotificationClicked)
    CleverTap.addInAppNotificationClickedListener(handleNotificationClicked)
    Biometrics.initBiometrics(true)
    Logger.init()
    const commonRequestParams = await getCommonRequestPayload()

    const apiLogger = {
      log: (message: string) => {
        ErrorHandler.addBreadcrumb(message)
      },
      error: (message: string) => {
        ErrorHandler.log(message)
      },
      onRequest: (request: ObjectType) => {
        try {
          const requestUrlWithoutQuery = RequestTrace.getRequestUrlFromRequestInterceptor(request?.baseURL, request?.url)
          const userAttributes = {
            userId: StoreRef.store?.AuthStore?.userId ?? '',
            packVersion: PACK_VERSION ?? ''
          }
          const requestTrace = RequestTrace.startNetworkTrace(requestUrlWithoutQuery, request.method.toUpperCase(), userAttributes)
          request.metadata = { requestTrace }
        } catch (error: any) {
          ErrorHandler.log(error.message)
        }
      },
      onResponse: (response: ObjectType) => {
        try {
          const extraParams = {
            metadata: true,
            appType: Device.appType,
            userName: StoreRef.store?.AuthStore?.userNickname ?? '',
            buildType: Device.buildType,
            errorMessage: response?.data?.errMessage ?? ''
          }
          const responseAttributes = {
            status: parseInt(response?.status) || 500,
            errorCode: parseInt(response?.data?.errCode) || null,
            extraParams: JSON.stringify(extraParams)
          }
          const { requestTrace } = response.config.metadata
          RequestTrace.endNetworkTrace(requestTrace, responseAttributes)
        } catch (error: any) {
          ErrorHandler.log(error.message)
        }
      }
    }
    ApiService.getInstance().init({
      configType: Device.isProd ? 'prod' : 'qa',
      config, commonRequestParams,
      logger: apiLogger,
      getDecodedToken: getDecodedTokenResult,
      getNewIdToken: getNewFirebaseToken
    })
    ApiService.getInstance().logoutHandler(logout)

    // External packages required for Connector Services
    const connectorUtils = { Logger, FirebasePerf, RNFS, Device, Crashlytics, getUnixTimeStamp }
    ConnectorService.getInstance().init({ configType: Device.isProd ? ENV.PROD : ENV.QA, config, Sentry: null, ...connectorUtils })

    setCanRenderApp(true)

  }

  useEffect(() => {
    (async () => {
      activateKeepAwakeAsync('PokerBaazi')
      // Very basic app initialization, preloads fonts, icons, sounds, images and services
      TraceUtils.stopAppLoadTrace()
      TraceUtils.startAppInitTrace()
      await appInitialize()
      TraceUtils.stopAppInitTrace()

      // For handling CleverTap Notification when ios app is in killed state
      if (props.UIApplicationLaunchOptionsRemoteNotificationKey) {
        await Storage.save('IOS_NOTIFICATION', props.UIApplicationLaunchOptionsRemoteNotificationKey.data, false)
      }
    })()

    return () => {
      CleverTap.removeNotificationClickedListener()
    }
  }, [])

  const NetworkLogs = useMemo(() => {
    if (!Device.isRelease) {
      if (NetworkLogsComponent === null) {
        NetworkLogsComponent = getScreen('NetworkLogs')
      }
      return <NetworkLogsComponent />
    }
    return null
  }, [])

  return useMemo(() => {

    // Before we show the app, we have to wait for our state to be ready. In the meantime, don't render anything.
    if (!canRenderApp) return null

    // On Android we use immersive mode, where action bar won't show. Variable initialWindowMetrics knows nothing about immersive mode and still thinks action bar is there. So, we help it improve.
    if (Device.isAndroid) {
      CustomSafeAreaAssets.initialWindowMetrics?.insets && (CustomSafeAreaAssets.initialWindowMetrics.insets.bottom = 0)
    }

    return (
      <GestureHandlerRootView style={GestureRootViewStyle}>
        <ApolloProvider client={client} >
          <RootStoreProvider value={StoreRef.store}>
            {/* Uncomment to support dark theme */}
            {/* <CustomThemeProvider> */}
            <BottomSheetModalProvider>
              <CustomSafeAreaAssets.SafeAreaProvider initialMetrics={CustomSafeAreaAssets.initialWindowMetrics}>
                <PortalProvider>
                  <NavigationContainer ref={RootNavigation} onStateChange={StoreRef.store.onNavStateChange}>
                    <RootNavigator />
                  </NavigationContainer>
                </PortalProvider>
                <Toaster />
                {NetworkLogs}
                <OutageNudge/>
                <FloatingVideo />
              </CustomSafeAreaAssets.SafeAreaProvider>
            </BottomSheetModalProvider>
            {/* </CustomThemeProvider> */}
          </RootStoreProvider>
        </ApolloProvider>
      </GestureHandlerRootView>
    )
  }, [canRenderApp])
})

export default App
